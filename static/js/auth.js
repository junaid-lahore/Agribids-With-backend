// ==========================================
// AgriBids - Authentication JavaScript
// ==========================================

// User management
let currentUser = JSON.parse(localStorage.getItem('agribids_user')) || null;

// Mock user database for demonstration
const mockUsers = [
    {
        id: 1,
        name: "Muhammad Ali",
        email: "farmer@agribids.com",
        phone: "+92 300 1234567",
        password: "password123",
        type: "farmer",
        verified: true
    },
    {
        id: 2,
        name: "Ahmed Hassan",
        email: "buyer@agribids.com",
        phone: "+92 301 1234567",
        password: "password123",
        type: "buyer",
        verified: true
    },
    {
        id: 3,
        name: "Fatima Khan",
        email: "sponsor@agribids.com",
        phone: "+92 302 1234567",
        password: "password123",
        type: "sponsor",
        verified: true
    }
];

// Initialize authentication
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
    setupAuthEventListeners();
    updateUIForUser();
});

function setupAuthEventListeners() {
    // Login form
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Registration form
    const registerForm = document.querySelector('.registration-form');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    // Logout buttons
    const logoutButtons = document.querySelectorAll('[data-action="logout"]');
    logoutButtons.forEach(btn => {
        btn.addEventListener('click', handleLogout);
    });
}

function handleLogin(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const loginId = formData.get('loginId') || formData.get('email') || formData.get('phone');
    const password = formData.get('password');

    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Logging in...';

    // Simulate API call delay
    setTimeout(() => {
        const user = authenticateUser(loginId, password);
        
        if (user) {
            // Store user session
            currentUser = user;
            localStorage.setItem('agribids_user', JSON.stringify(user));

            showAuthNotification('Login successful! Redirecting...', 'success');
            
            // Redirect to dashboard
            setTimeout(() => {
                redirectToDashboard(user.type);
            }, 1500);
        } else {
            showAuthNotification('Invalid email/phone or password. Please try again.', 'error');
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    }, 1500);
}

function handleRegister(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const userData = {
        name: formData.get('fullName') || formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone') || formData.get('phoneNumber'),
        password: formData.get('password'),
        confirmPassword: formData.get('confirmPassword'),
        userType: formData.get('userType') || 'farmer',
        cnic: formData.get('cnic'),
        province: formData.get('province'),
        city: formData.get('city'),
        address: formData.get('address')
    };

    // Validate form data
    if (!validateRegistrationData(userData)) {
        return;
    }

    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Creating account...';

    // Simulate registration process
    setTimeout(() => {
        const newUser = registerUser(userData);
        
        if (newUser) {
            showAuthNotification('Registration successful! Please verify your phone number.', 'success');
            
            // Simulate OTP verification
            setTimeout(() => {
                currentUser = newUser;
                localStorage.setItem('agribids_user', JSON.stringify(newUser));
                
                showAuthNotification('Account verified! Welcome to AgriBids.', 'success');
                
                setTimeout(() => {
                    redirectToDashboard(newUser.type);
                }, 1500);
            }, 2000);
        } else {
            showAuthNotification('Registration failed. Email or phone may already exist.', 'error');
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    }, 2000);
}

function authenticateUser(loginId, password) {
    // Check against mock database
    const user = mockUsers.find(u => 
        (u.email === loginId || u.phone === loginId) && u.password === password
    );

    // Also check for demo credentials
    if (!user) {
        if ((loginId === '03001234567' || loginId === 'demo@agribids.com') && password === 'demo123') {
            return {
                id: 999,
                name: 'Demo User',
                email: 'demo@agribids.com',
                phone: '03001234567',
                type: 'farmer',
                verified: true
            };
        }
    }

    return user;
}

function registerUser(userData) {
    // Check if user already exists
    const existingUser = mockUsers.find(u =>
        u.email === userData.email || u.phone === userData.phone || u.phone === userData.phoneNumber
    );

    if (existingUser) {
        return null; // User already exists
    }

    // Create new user
    const newUser = {
        id: Date.now(),
        name: userData.name,
        fullName: userData.name,
        businessName: userData.businessName,
        businessType: userData.businessType,
        email: userData.email,
        phone: userData.phone || userData.phoneNumber,
        type: userData.userType || 'farmer',
        cnic: userData.cnic,
        province: userData.province,
        city: userData.city,
        address: userData.address,
        marketingConsent: userData.marketingConsent || false,
        verified: true, // Auto-verify for demo
        registrationDate: new Date().toISOString()
    };

    // Add to mock database
    mockUsers.push(newUser);

    return newUser;
}

function validateRegistrationData(data) {
    const errors = [];

    // Required fields validation
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Name must be at least 2 characters long');
    }

    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Please enter a valid email address');
    }

    if (!data.phone || !isValidPhone(data.phone)) {
        errors.push('Please enter a valid Pakistani phone number');
    }

    if (!data.password || data.password.length < 6) {
        errors.push('Password must be at least 6 characters long');
    }

    if (data.password !== data.confirmPassword) {
        errors.push('Passwords do not match');
    }

    if (errors.length > 0) {
        showAuthNotification(errors.join('<br>'), 'error');
        return false;
    }

    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^(\+92|92|0)?3[0-9]{9}$/;
    return phoneRegex.test(phone.replace(/\s+/g, ''));
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem('agribids_user');
    
    showAuthNotification('Logged out successfully', 'success');
    
    setTimeout(() => {
        window.location.href = window.location.pathname.includes('pages/') ? '../index.html' : 'index.html';
    }, 1000);
}

function checkAuthStatus() {
    const savedUser = localStorage.getItem('agribids_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
    }
}

function updateUIForUser() {
    if (!currentUser) return;

    // Update login buttons to show user name
    const loginButtons = document.querySelectorAll('a[href*="login.html"]');
    loginButtons.forEach(btn => {
        if (!btn.classList.contains('btn-success')) return; // Skip if not the main login button
        
        btn.innerHTML = `<i class="bi bi-person-circle me-2"></i>${currentUser.name}`;
        btn.href = getDashboardURL(currentUser.type);
        btn.title = 'Go to Dashboard';
    });

    // Show user-specific content
    const userElements = document.querySelectorAll('[data-user-only]');
    userElements.forEach(el => el.style.display = 'block');

    // Hide guest-only content
    const guestElements = document.querySelectorAll('[data-guest-only]');
    guestElements.forEach(el => el.style.display = 'none');

    // Add logout option to user dropdown if exists
    addLogoutOption();
}

function addLogoutOption() {
    // This would add a logout option to user dropdown menus
    // Implementation depends on the specific UI structure
}

function getDashboardURL(userType) {
    const dashboardMap = {
        'farmer': 'pages/farmer-dashboard.html',
        'buyer': 'pages/farmer-dashboard.html', // Using farmer dashboard for now
        'sponsor': 'pages/farmer-dashboard.html' // Using farmer dashboard for now
    };

    const url = dashboardMap[userType] || 'pages/farmer-dashboard.html';
    
    // Adjust path based on current location
    if (window.location.pathname.includes('pages/')) {
        return url.replace('pages/', '');
    }
    
    return url;
}

function redirectToDashboard(userType) {
    const url = getDashboardURL(userType);
    window.location.href = url;
}

function requireAuth() {
    if (!currentUser) {
        showAuthNotification('Please login to access this feature', 'warning');
        setTimeout(() => {
            window.location.href = window.location.pathname.includes('pages/') ? 'login.html' : 'pages/login.html';
        }, 1500);
        return false;
    }
    return true;
}

function showAuthNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px; box-shadow: 0 4px 12px rgba(0,0,0,0.15);';
    
    const icon = type === 'success' ? 'bi-check-circle-fill' : 
                 type === 'error' ? 'bi-exclamation-circle-fill' : 
                 type === 'warning' ? 'bi-exclamation-triangle-fill' :
                 'bi-info-circle-fill';
    
    notification.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="bi ${icon} me-2"></i>
            <span>${message}</span>
        </div>
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Export functions for global access
window.auth = {
    getCurrentUser: () => currentUser,
    isLoggedIn: () => !!currentUser,
    requireAuth,
    logout: handleLogout,
    login: (email, password) => authenticateUser(email, password),
    register: registerUser
};

// Make registerUser available globally for register.html
window.registerUser = registerUser;

// Demo credentials helper
window.showDemoCredentials = function() {
    showAuthNotification(`
        <strong>Demo Credentials:</strong><br>
        Email: demo@agribids.com<br>
        Phone: 03001234567<br>
        Password: demo123
    `, 'info');
};
