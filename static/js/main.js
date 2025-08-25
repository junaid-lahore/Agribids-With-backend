// ==========================================
// AgriBids - Main JavaScript Functionality
// ==========================================

// Global variables
let currentUser = null;
let marketData = [];
let notificationCount = 0;

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadMarketData();
    startMarketTicker();
    checkUserSession();
    loadHomepageProducts();
});

// Main app initialization
function initializeApp() {
    console.log('AgriBids App Initialized');

    // Initialize tooltips
    initializeTooltips();

    // Initialize modals
    initializeModals();

    // Initialize form validation
    initializeFormValidation();

    // Initialize search functionality
    initializeSearch();

    // Show welcome message for first-time visitors
    showWelcomeMessage();
}

// Setup event listeners
function setupEventListeners() {
    // Navigation smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            // Only prevent default and scroll for valid selectors (not just '#')
            if (href && href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Mobile menu handling
    const navbarToggler = document.querySelector('.navbar-toggler');
    if (navbarToggler) {
        navbarToggler.addEventListener('click', function() {
            const navbar = document.querySelector('.navbar-collapse');
            navbar.classList.toggle('show');
        });
    }

    // Form submissions
    document.addEventListener('submit', handleFormSubmission);

    // File upload handling
    document.addEventListener('change', handleFileUpload);

    // Button clicks
    document.addEventListener('click', handleButtonClicks);

    // Window scroll events
    window.addEventListener('scroll', handleScroll);

    // Resize events
    window.addEventListener('resize', handleResize);
}

// Initialize Bootstrap tooltips
function initializeTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// Initialize Bootstrap modals
function initializeModals() {
    const modalElements = document.querySelectorAll('.modal');
    modalElements.forEach(modalEl => {
        modalEl.addEventListener('show.bs.modal', function() {
            console.log('Modal opening:', modalEl.id);
        });

        modalEl.addEventListener('hidden.bs.modal', function() {
            console.log('Modal closed:', modalEl.id);
        });
    });
}

// Initialize form validation
function initializeFormValidation() {
    const forms = document.querySelectorAll('.needs-validation');

    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        });
    });
}

// Initialize search functionality
function initializeSearch() {
    const searchInputs = document.querySelectorAll('[data-search]');

    searchInputs.forEach(input => {
        input.addEventListener('input', debounce(function() {
            const query = this.value.toLowerCase();
            const target = this.getAttribute('data-search');
            performSearch(query, target);
        }, 300));
    });

    // Initialize navbar search
    const navbarSearchForm = document.querySelector('.navbar-search form');
    const navbarSearchInput = document.querySelector('.navbar-search .search-input');

    if (navbarSearchForm && navbarSearchInput) {
        navbarSearchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = navbarSearchInput.value.trim();
            if (query) {
                performNavbarSearch(query);
            }
        });

        navbarSearchInput.addEventListener('input', debounce(function() {
            const query = this.value.toLowerCase().trim();
            if (query.length > 2) {
                showSearchSuggestions(query);
            } else {
                hideSearchSuggestions();
            }
        }, 300));

        // Hide suggestions when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.navbar-search')) {
                hideSearchSuggestions();
            }
        });
    }
}

// Market data functionality
function loadMarketData() {
    // Simulated market data - in real app, this would come from an API
    marketData = [
        { crop: 'Wheat', price: 3200, unit: '40kg', change: '+2.5%', icon: '🌾' },
        { crop: 'Corn', price: 2800, unit: '40kg', change: '-1.2%', icon: '🌽' },
        { crop: 'Rice', price: 4500, unit: '40kg', change: '+5.1%', icon: '🍚' },
        { crop: 'Potato', price: 1800, unit: '40kg', change: '+3.8%', icon: '🥔' },
        { crop: 'Onion', price: 2200, unit: '40kg', change: '-0.5%', icon: '🧄' },
        { crop: 'Tomato', price: 3000, unit: '40kg', change: '+7.2%', icon: '🍅' },
        { crop: 'Cotton', price: 5500, unit: '40kg', change: '+1.8%', icon: '🌿' }
    ];

    updateMarketDisplay();
}

// Start market ticker animation
function startMarketTicker() {
    const tickerStrip = document.querySelector('.market-ticker-strip');
    if (!tickerStrip) return;

    // Ensure animation starts immediately by triggering a reflow
    tickerStrip.style.animationPlayState = 'running';

    // Optional: Update content dynamically (but preserve CSS animation)
    // This allows for real-time price updates while maintaining the smooth scroll
    setInterval(() => {
        if (marketData.length > 0) {
            const tickerContent = marketData.map(item => {
                const price = window.AgriBidsLang ?
                    window.AgriBidsLang.formatCurrency(item.price) :
                    `Rs ${item.price.toLocaleString()}`;
                return `<span class="ticker-item">${item.icon} ${item.crop}: ${price}/${item.unit}</span>`;
            }).join('');

            // Duplicate content for seamless loop
            tickerStrip.innerHTML = tickerContent + tickerContent;
        }
    }, 30000); // Update every 30 seconds to match price refresh cycles
}

// Update market display
function updateMarketDisplay() {
    const marketContainer = document.querySelector('.market-rates-container');
    if (!marketContainer) return;

    const marketHTML = marketData.map(item => {
        const changeClass = item.change.startsWith('+') ? 'text-success' : 'text-danger';
        const price = window.AgriBidsLang ?
            window.AgriBidsLang.formatCurrency(item.price) :
            `Rs ${item.price.toLocaleString()}`;

        return `
            <div class="col-md-4 mb-3">
                <div class="card h-100">
                    <div class="card-body text-center">
                        <div class="h2 mb-2">${item.icon}</div>
                        <h6 class="card-title">${item.crop}</h6>
                        <p class="card-text">
                            <strong>${price}</strong>/${item.unit}<br>
                            <small class="${changeClass}">${item.change}</small>
                        </p>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    marketContainer.innerHTML = marketHTML;
}

// Handle form submissions
function handleFormSubmission(event) {
    const form = event.target;

    if (form.classList.contains('crop-upload-form')) {
        event.preventDefault();
        handleCropUpload(form);
    } else if (form.classList.contains('login-form')) {
        event.preventDefault();
        handleLogin(form);
    } else if (form.classList.contains('registration-form')) {
        event.preventDefault();
        handleRegistration(form);
    } else if (form.classList.contains('contact-form')) {
        event.preventDefault();
        handleContactForm(form);
    }
}

// Handle crop upload
function handleCropUpload(form) {
    const formData = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');

    // Show loading state
    showLoading(submitBtn);

    // Simulate API call
    setTimeout(() => {
        hideLoading(submitBtn);
        showNotification('Crop uploaded successfully!', 'success');
        form.reset();

        // Redirect to dashboard
        window.location.href = 'farmer-dashboard.html';
    }, 2000);
}

// Handle login
function handleLogin(form) {
    const formData = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');

    showLoading(submitBtn);

    // Simulate login process
    setTimeout(() => {
        hideLoading(submitBtn);

        // Set user session
        currentUser = {
            id: 1,
            name: formData.get('name') || 'Muhammad Ali',
            type: formData.get('userType') || 'farmer',
            phone: formData.get('phone') || '+92 300 1234567'
        };

        localStorage.setItem('agribids_user', JSON.stringify(currentUser));

        showNotification('Login successful!', 'success');

        // Redirect based on user type
        redirectToDashboard(currentUser.type);
    }, 1500);
}

// Handle registration
function handleRegistration(form) {
    const formData = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');

    showLoading(submitBtn);

    // Simulate registration process
    setTimeout(() => {
        hideLoading(submitBtn);
        showNotification('Registration successful! Please verify your phone number.', 'success');

        // Show OTP modal or redirect
        showOTPModal(formData.get('phone'));
    }, 2000);
}

// Handle contact form
function handleContactForm(form) {
    const formData = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');

    showLoading(submitBtn);

    setTimeout(() => {
        hideLoading(submitBtn);
        showNotification('Message sent successfully! We will contact you soon.', 'success');
        form.reset();
    }, 1500);
}

// Handle file uploads
function handleFileUpload(event) {
    const input = event.target;

    if (input.type === 'file' && input.files.length > 0) {
        const file = input.files[0];

        // Validate file type and size
        if (validateFileUpload(file)) {
            previewFile(file, input);
        } else {
            input.value = '';
            showNotification('Invalid file. Please select an image under 5MB.', 'error');
        }
    }
}

// Validate file uploads
function validateFileUpload(file) {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!allowedTypes.includes(file.type)) {
        return false;
    }

    if (file.size > maxSize) {
        return false;
    }

    return true;
}

// Preview uploaded file
function previewFile(file, input) {
    const previewContainer = input.parentElement.querySelector('.file-preview');
    if (!previewContainer) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        previewContainer.innerHTML = `
            <div class="preview-image">
                <img src="${e.target.result}" alt="Preview" class="img-fluid rounded">
                <button type="button" class="btn btn-sm btn-danger position-absolute top-0 end-0 m-2" onclick="removeFilePreview(this)">
                    <i class="bi bi-x"></i>
                </button>
            </div>
        `;
    };
    reader.readAsDataURL(file);
}

// Remove file preview
function removeFilePreview(button) {
    const previewContainer = button.closest('.file-preview');
    const fileInput = previewContainer.parentElement.querySelector('input[type="file"]');

    previewContainer.innerHTML = '';
    fileInput.value = '';
}

// Handle various button clicks
function handleButtonClicks(event) {
    const button = event.target.closest('button');
    if (!button) return;

    // WhatsApp contact buttons
    if (button.classList.contains('whatsapp-contact')) {
        const phone = button.getAttribute('data-phone') || '+923001234567';
        const message = button.getAttribute('data-message') || 'Hello, I need help with AgriBids.';
        openWhatsApp(phone, message);
    }

    // Voice support buttons
    if (button.classList.contains('voice-support')) {
        const text = button.getAttribute('data-text') || button.textContent;
        if (window.AgriBidsLang) {
            window.AgriBidsLang.speakText(text);
        }
    }

    // Share buttons
    if (button.classList.contains('share-crop')) {
        const cropId = button.getAttribute('data-crop-id');
        shareCrop(cropId);
    }

    // Filter buttons
    if (button.classList.contains('filter-btn')) {
        const filterType = button.getAttribute('data-filter');
        applyFilter(filterType, button);
    }
}

// Handle scroll events
function handleScroll() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    }

    // Animate elements on scroll
    animateOnScroll();
}

// Handle window resize
function handleResize() {
    // Update mobile-specific functionality
    updateMobileLayout();

    // Update chart sizes if any
    updateChartSizes();
}

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.animate-on-scroll');

    elements.forEach(element => {
        const rect = element.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

        if (isVisible && !element.classList.contains('animated')) {
            element.classList.add('animated', 'fadeInUp');
        }
    });
}

// Check user session
function checkUserSession() {
    const savedUser = localStorage.getItem('agribids_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }
}

// Update UI for logged in user
function updateUIForLoggedInUser() {
    if (!currentUser) return;

    // Update login button to show user name
    const loginBtn = document.querySelector('a[href*="login"]');
    if (loginBtn) {
        loginBtn.innerHTML = `<i class="bi bi-person-circle me-2"></i>${currentUser.name}`;
        loginBtn.href = getDashboardURL(currentUser.type);
    }

    // Show user-specific content
    const userElements = document.querySelectorAll('[data-user-only]');
    userElements.forEach(el => el.style.display = 'block');

    // Hide guest-only content
    const guestElements = document.querySelectorAll('[data-guest-only]');
    guestElements.forEach(el => el.style.display = 'none');
}

// Get dashboard URL based on user type
function getDashboardURL(userType) {
    const dashboardMap = {
        'farmer': 'pages/farmer-dashboard.html',
        'buyer': 'pages/buyer-dashboard.html',
        'sponsor': 'pages/sponsor-dashboard.html',
        'admin': 'pages/admin-dashboard.html'
    };

    return dashboardMap[userType] || 'pages/farmer-dashboard.html';
}

// Redirect to appropriate dashboard
function redirectToDashboard(userType) {
    const url = getDashboardURL(userType);
    setTimeout(() => {
        window.location.href = url;
    }, 1000);
}

// Show loading state
function showLoading(button) {
    if (!button) return;

    button.disabled = true;
    button.innerHTML = `<span class="loading me-2"></span>Loading...`;
}

// Hide loading state
function hideLoading(button) {
    if (!button) return;

    button.disabled = false;
    // Restore original text - in real app, store this beforehand
    button.innerHTML = button.getAttribute('data-original-text') || 'Submit';
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';

    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Open WhatsApp
function openWhatsApp(phone, message) {
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=${encodedMessage}`;
    window.open(url, '_blank');
}

// Share crop functionality
function shareCrop(cropId) {
    if (navigator.share) {
        navigator.share({
            title: 'Check out this crop on AgriBids',
            text: 'Fresh crop available for direct purchase',
            url: `${window.location.origin}/crop/${cropId}`
        });
    } else {
        // Fallback - copy to clipboard
        const url = `${window.location.origin}/crop/${cropId}`;
        navigator.clipboard.writeText(url).then(() => {
            showNotification('Crop link copied to clipboard!', 'success');
        });
    }
}

// Apply filters
function applyFilter(filterType, button) {
    // Remove active class from all filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Add active class to clicked button
    button.classList.add('active');

    // Apply filter logic
    const items = document.querySelectorAll('[data-filter-item]');
    items.forEach(item => {
        const itemType = item.getAttribute('data-filter-item');
        if (filterType === 'all' || itemType === filterType) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });

    showNotification(`Filter applied: ${filterType}`, 'info');
}

// Search functionality
function performSearch(query, target) {
    const searchableElements = document.querySelectorAll(`[data-searchable="${target}"]`);

    searchableElements.forEach(element => {
        const text = element.textContent.toLowerCase();
        if (text.includes(query)) {
            element.style.display = 'block';
        } else {
            element.style.display = 'none';
        }
    });
}

// Navbar search functionality
function performNavbarSearch(query) {
    // If we're on the homepage, show loading and redirect to shop
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        showNotification(`Searching for "${query}"...`, 'info');
        // Redirect to shop page with search query
        window.location.href = `agribid-shop.html?search=${encodeURIComponent(query)}`;
    } else {
        // If we're on another page, perform local search
        performLocalSearch(query);
    }
}

// Perform local search on current page
function performLocalSearch(query) {
    const searchableItems = document.querySelectorAll('.product-card, .card[data-searchable]');
    let visibleCount = 0;

    searchableItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(query.toLowerCase())) {
            item.closest('.col-lg-3, .col-md-4, .col-sm-6, .col-12').style.display = 'block';
            visibleCount++;
        } else {
            item.closest('.col-lg-3, .col-md-4, .col-sm-6, .col-12').style.display = 'none';
        }
    });

    showNotification(`Found ${visibleCount} result(s) for "${query}"`, 'info');
}

// Show search suggestions
function showSearchSuggestions(query) {
    const searchContainer = document.querySelector('.navbar-search');
    const existingSuggestions = document.querySelector('.search-suggestions');

    // Remove existing suggestions
    if (existingSuggestions) {
        existingSuggestions.remove();
    }

    // Sample search suggestions - in real app, this would come from API
    const suggestions = [
        'Tomatoes', 'Potatoes', 'Mangoes', 'Rice', 'Wheat', 'Corn',
        'Onions', 'Chilies', 'Oranges', 'Milk', 'Cotton', 'Sugarcane'
    ];

    const filteredSuggestions = suggestions.filter(item =>
        item.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);

    if (filteredSuggestions.length > 0) {
        const suggestionsDiv = document.createElement('div');
        suggestionsDiv.className = 'search-suggestions position-absolute bg-white border rounded shadow-lg';
        suggestionsDiv.style.cssText = 'top: 100%; left: 0; right: 0; z-index: 1000; max-height: 200px; overflow-y: auto;';

        const suggestionsHTML = filteredSuggestions.map(suggestion => `
            <div class="suggestion-item p-2 border-bottom" style="cursor: pointer;" onclick="selectSuggestion('${suggestion}')">
                <i class="bi bi-search me-2 text-muted"></i>${suggestion}
            </div>
        `).join('');

        suggestionsDiv.innerHTML = suggestionsHTML;
        searchContainer.appendChild(suggestionsDiv);

        // Add hover effects
        const suggestionItems = suggestionsDiv.querySelectorAll('.suggestion-item');
        suggestionItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.style.backgroundColor = '#f8f9fa';
            });
            item.addEventListener('mouseleave', function() {
                this.style.backgroundColor = 'white';
            });
        });
    }
}

// Hide search suggestions
function hideSearchSuggestions() {
    const suggestions = document.querySelector('.search-suggestions');
    if (suggestions) {
        suggestions.remove();
    }
}

// Select suggestion
function selectSuggestion(suggestion) {
    const searchInput = document.querySelector('.navbar-search .search-input');
    if (searchInput) {
        searchInput.value = suggestion;
        performNavbarSearch(suggestion);
        hideSearchSuggestions();
    }
}

// Show welcome message for first-time visitors
function showWelcomeMessage() {
    if (!localStorage.getItem('agribids_visited')) {
        setTimeout(() => {
            showNotification('Welcome to AgriBids! Your digital farming partner.', 'success');
            localStorage.setItem('agribids_visited', 'true');
        }, 2000);
    }
}

// Show OTP modal
function showOTPModal(phone) {
    const modalHTML = `
        <div class="modal fade" id="otpModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Verify Phone Number</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <p>We've sent a verification code to <strong>${phone}</strong></p>
                        <div class="mb-3">
                            <label class="form-label">Enter 6-digit code:</label>
                            <input type="text" class="form-control text-center" maxlength="6" placeholder="------">
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-success" onclick="verifyOTP()">Verify</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = new bootstrap.Modal(document.getElementById('otpModal'));
    modal.show();
}

// Verify OTP
function verifyOTP() {
    const otpInput = document.querySelector('#otpModal input');
    const otp = otpInput.value;

    if (otp.length === 6) {
        showNotification('Phone number verified successfully!', 'success');
        const modal = bootstrap.Modal.getInstance(document.getElementById('otpModal'));
        modal.hide();

        // Remove modal from DOM
        setTimeout(() => {
            document.getElementById('otpModal').remove();
        }, 300);

        // Redirect to dashboard
        window.location.href = 'farmer-dashboard.html';
    } else {
        showNotification('Please enter a valid 6-digit code.', 'error');
    }
}

// Update mobile layout
function updateMobileLayout() {
    const isMobile = window.innerWidth < 768;

    if (isMobile) {
        // Mobile-specific adjustments
        document.body.classList.add('mobile-layout');
    } else {
        document.body.classList.remove('mobile-layout');
    }
}

// Update chart sizes (placeholder)
function updateChartSizes() {
    // This would update any charts or graphs in the dashboards
    const charts = document.querySelectorAll('.chart-container');
    charts.forEach(chart => {
        // Resize chart logic would go here
    });
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Load homepage products
function loadHomepageProducts() {
    const homeProductsGrid = document.getElementById('productsGrid');
    if (!homeProductsGrid) return;

    // Sample products for homepage display
    const featuredProducts = [
        {
            id: 1,
            name: "Fresh Tomatoes",
            nameUrdu: "تازہ ٹماٹر",
            price: 120,
            originalPrice: 150,
            unit: "kg",
            category: "vegetables",
            image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=300&fit=crop",
            description: "Fresh, organic tomatoes directly from our farms.",
            farmer: "Muhammad Ali",
            location: "Punjab",
            rating: 4.8
        },
        {
            id: 2,
            name: "Organic Potatoes",
            nameUrdu: "آرگینک آلو",
            price: 80,
            originalPrice: 100,
            unit: "kg",
            category: "vegetables",
            image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=300&fit=crop",
            description: "Premium quality organic potatoes, grown without pesticides.",
            farmer: "Ahmed Hassan",
            location: "Sindh",
            rating: 4.6
        },
        {
            id: 3,
            name: "Fresh Mangoes",
            nameUrdu: "تازہ آم",
            price: 300,
            originalPrice: 350,
            unit: "dozen",
            category: "fruits",
            image: "https://images.unsplash.com/photo-1553279768-865429a0bda4?w=400&h=300&fit=crop",
            description: "Sweet and juicy mangoes from the finest orchards.",
            farmer: "Fatima Khan",
            location: "KPK",
            rating: 4.9
        },
        {
            id: 4,
            name: "Basmati Rice",
            nameUrdu: "بسماتی چاول",
            price: 200,
            originalPrice: 250,
            unit: "kg",
            category: "grains",
            image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop",
            description: "Premium Basmati rice with authentic aroma and taste.",
            farmer: "Usman Malik",
            location: "Punjab",
            rating: 4.7
        },
        {
            id: 5,
            name: "Fresh Milk",
            nameUrdu: "تازہ دودھ",
            price: 150,
            originalPrice: 180,
            unit: "liter",
            category: "dairy",
            image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=300&fit=crop",
            description: "Pure, fresh milk from grass-fed cows.",
            farmer: "Hassan Ali",
            location: "Balochistan",
            rating: 4.5
        },
        {
            id: 6,
            name: "Red Onions",
            nameUrdu: "سرخ پیاز",
            price: 90,
            originalPrice: 110,
            unit: "kg",
            category: "vegetables",
            image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=300&fit=crop",
            description: "Fresh red onions with strong flavor.",
            farmer: "Abdul Rahman",
            location: "Sindh",
            rating: 4.4
        },
        {
            id: 7,
            name: "Green Chilies",
            nameUrdu: "ہری مرچ",
            price: 200,
            originalPrice: 240,
            unit: "kg",
            category: "vegetables",
            image: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=400&h=300&fit=crop",
            description: "Spicy green chilies for authentic Pakistani flavors.",
            farmer: "Sara Ahmed",
            location: "Punjab",
            rating: 4.6
        },
        {
            id: 8,
            name: "Sweet Oranges",
            nameUrdu: "میٹھے کینو",
            price: 180,
            originalPrice: 220,
            unit: "dozen",
            category: "fruits",
            image: "https://images.unsplash.com/photo-1582979512210-99b6a53386f9?w=400&h=300&fit=crop",
            description: "Juicy and sweet oranges packed with vitamin C.",
            farmer: "Zainab Ali",
            location: "Punjab",
            rating: 4.7
        }
    ];

    featuredProducts.forEach(product => {
        const productCard = createHomepageProductCard(product);
        homeProductsGrid.appendChild(productCard);
    });
}

function createHomepageProductCard(product) {
    const productDiv = document.createElement('div');
    productDiv.className = 'col-lg-3 col-md-4 col-sm-6 mb-4';

    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

    productDiv.innerHTML = `
        <div class="card product-card h-100 border-0 shadow-sm" style="transition: transform 0.3s ease;">
            <div class="position-relative">
                <img src="${product.image}" class="card-img-top" alt="${product.name}" style="height: 200px; object-fit: cover;">
                <span class="badge bg-success position-absolute top-0 start-0 m-2">${discount}% OFF</span>
            </div>
            <div class="card-body d-flex flex-column">
                <h6 class="card-title fw-bold text-success">${product.name}</h6>
                <p class="card-text text-muted small">${product.nameUrdu}</p>
                <div class="d-flex align-items-center mb-2">
                    <div class="rating">
                        ${generateStarRating(product.rating)}
                        <small class="text-muted ms-1">(${product.rating})</small>
                    </div>
                </div>
                <p class="card-text small text-muted">${product.description}</p>
                <div class="mt-auto">
                    <div class="d-flex align-items-center justify-content-between mb-2">
                        <div>
                            <span class="h6 fw-bold text-success">PKR ${product.price}</span>
                            <small class="text-muted text-decoration-line-through ms-1">PKR ${product.originalPrice}</small>
                        </div>
                        <small class="text-muted">per ${product.unit}</small>
                    </div>
                    <div class="d-flex align-items-center justify-content-between small text-muted mb-2">
                        <span><i class="bi bi-person-circle"></i> ${product.farmer}</span>
                        <span><i class="bi bi-geo-alt"></i> ${product.location}</span>
                    </div>
                    <button class="btn btn-success w-100" onclick="viewProduct(${product.id})">
                        <i class="bi bi-eye me-2"></i>View Product
                    </button>
                </div>
            </div>
        </div>
    `;

    // Add hover effect
    const card = productDiv.querySelector('.card');
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });

    return productDiv;
}

function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let starsHTML = '';

    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="bi bi-star-fill text-warning"></i>';
    }

    if (hasHalfStar) {
        starsHTML += '<i class="bi bi-star-half text-warning"></i>';
    }

    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="bi bi-star text-warning"></i>';
    }

    return starsHTML;
}

function viewProduct(productId) {
    // Find the product from the sample data
    const sampleProducts = [
        {
            id: 1,
            name: "Fresh Tomatoes",
            nameUrdu: "تازہ ٹماٹر",
            price: 120,
            originalPrice: 150,
            unit: "kg",
            category: "vegetables",
            image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=300&fit=crop",
            description: "Fresh, organic tomatoes directly from our farms. Perfect for cooking and salads.",
            farmer: "Muhammad Ali",
            location: "Punjab",
            rating: 4.8,
            inStock: true,
            harvest: "2024-01-15",
            seller: "Muhammad Ali"
        },
        {
            id: 2,
            name: "Organic Potatoes",
            nameUrdu: "آرگینک آلو",
            price: 80,
            originalPrice: 100,
            unit: "kg",
            category: "vegetables",
            image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=300&fit=crop",
            description: "Premium quality organic potatoes, grown without pesticides.",
            farmer: "Ahmed Hassan",
            location: "Sindh",
            rating: 4.6,
            inStock: true,
            harvest: "2024-01-10",
            seller: "Ahmed Hassan"
        },
        {
            id: 3,
            name: "Fresh Mangoes",
            nameUrdu: "تازہ آم",
            price: 300,
            originalPrice: 350,
            unit: "dozen",
            category: "fruits",
            image: "https://images.unsplash.com/photo-1553279768-865429a0bda4?w=400&h=300&fit=crop",
            description: "Sweet and juicy mangoes from the finest orchards in Pakistan.",
            farmer: "Fatima Khan",
            location: "KPK",
            rating: 4.9,
            inStock: true,
            harvest: "2024-01-20",
            seller: "Fatima Khan"
        },
        {
            id: 4,
            name: "Basmati Rice",
            nameUrdu: "بسماتی چاول",
            price: 200,
            originalPrice: 250,
            unit: "kg",
            category: "grains",
            image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop",
            description: "Premium Basmati rice with authentic aroma and taste.",
            farmer: "Usman Malik",
            location: "Punjab",
            rating: 4.7,
            inStock: true,
            harvest: "2024-01-05",
            seller: "Usman Malik"
        },
        {
            id: 5,
            name: "Fresh Milk",
            nameUrdu: "تازہ دودھ",
            price: 150,
            originalPrice: 180,
            unit: "liter",
            category: "dairy",
            image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=300&fit=crop",
            description: "Pure, fresh milk from grass-fed cows.",
            farmer: "Hassan Ali",
            location: "Balochistan",
            rating: 4.5,
            inStock: true,
            harvest: "2024-01-25",
            seller: "Hassan Ali"
        },
        {
            id: 6,
            name: "Red Onions",
            nameUrdu: "سرخ پیاز",
            price: 90,
            originalPrice: 110,
            unit: "kg",
            category: "vegetables",
            image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=300&fit=crop",
            description: "Fresh red onions with strong flavor, perfect for cooking.",
            farmer: "Abdul Rahman",
            location: "Sindh",
            rating: 4.4,
            inStock: true,
            harvest: "2024-01-12",
            seller: "Abdul Rahman"
        }
    ];
    
    const product = sampleProducts.find(p => p.id === productId);
    if (product) {
        // Store product data in localStorage for the detail page
        localStorage.setItem('selectedProduct', JSON.stringify(product));
        // Redirect to product detail page
        window.location.href = 'agribid-product.html';
    }
}

// Export functions for global use
window.AgriBidsMain = {
    showNotification,
    openWhatsApp,
    shareCrop,
    getCurrentUser: () => currentUser,
    logout: () => {
        localStorage.removeItem('agribids_user');
        currentUser = null;
        window.location.href = 'index.html';
    },
    loadHomepageProducts,
    viewProduct
};
