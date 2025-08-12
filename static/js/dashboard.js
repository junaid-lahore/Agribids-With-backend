// ==========================================
// AgriBids - Dashboard JavaScript Functionality
// ==========================================

// Dashboard state management
let dashboardData = {
    user: null,
    stats: {
        activeListings: 0,
        totalEarnings: 0,
        totalSales: 0,
        rating: 0
    },
    crops: [],
    transactions: [],
    notifications: [],
    offers: []
};

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    if (isDashboardPage()) {
        initializeDashboard();
        loadDashboardData();
        setupDashboardEventListeners();
    }
});

// Check if current page is a dashboard page
function isDashboardPage() {
    return window.location.pathname.includes('dashboard.html');
}

// Initialize dashboard functionality
function initializeDashboard() {
    console.log('Dashboard initialized');
    
    // Load user data from localStorage
    const savedUser = localStorage.getItem('agribids_user');
    if (savedUser) {
        dashboardData.user = JSON.parse(savedUser);
        updateUserInterface();
    } else {
        // Redirect to login if no user data
        redirectToLogin();
    }
    
    // Initialize dashboard widgets
    initializeStatsCards();
    initializeNotifications();
    initializeWeatherWidget();
    
    // Load sample data for demo
    loadSampleData();
}

// Load dashboard data (in real app, this would be API calls)
function loadDashboardData() {
    // Simulate API loading delay
    showDashboardLoading();
    
    setTimeout(() => {
        updateDashboardStats();
        updateCropListings();
        updateRecentTransactions();
        updateNotifications();
        hideDashboardLoading();
    }, 1000);
}

// Setup dashboard-specific event listeners
function setupDashboardEventListeners() {
    // Filter buttons for crop listings
    document.querySelectorAll('.btn-group .btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from siblings
            this.parentElement.querySelectorAll('.btn').forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.textContent.toLowerCase().trim();
            filterCropListings(filter);
        });
    });
    
    // Quick action buttons
    const uploadBtn = document.querySelector('[data-bs-target="#uploadCropModal"]');
    if (uploadBtn) {
        uploadBtn.addEventListener('click', () => {
            console.log('Opening crop upload modal');
        });
    }
    
    // Crop upload form submission
    const cropForm = document.querySelector('.crop-upload-form');
    if (cropForm) {
        cropForm.addEventListener('submit', handleCropUpload);
    }
    
    // Edit crop buttons
    document.addEventListener('click', function(e) {
        if (e.target.textContent.includes('Edit')) {
            handleEditCrop(e.target);
        }
    });
    
    // View offers buttons
    document.addEventListener('click', function(e) {
        if (e.target.textContent.includes('View Offers')) {
            handleViewOffers(e.target);
        }
    });
    
    // Notification clicks
    document.addEventListener('click', function(e) {
        if (e.target.closest('.list-group-item')) {
            handleNotificationClick(e.target.closest('.list-group-item'));
        }
    });
}

// Update user interface with user data
function updateUserInterface() {
    if (!dashboardData.user) return;
    
    // Update user name in navigation
    const userNameElements = document.querySelectorAll('[data-en="Muhammad Ali"]');
    userNameElements.forEach(el => {
        el.textContent = dashboardData.user.name;
    });
    
    // Update welcome message
    const welcomeElements = document.querySelectorAll('[data-en*="Welcome back"]');
    welcomeElements.forEach(el => {
        const currentLang = window.AgriBidsLang ? window.AgriBidsLang.getCurrentLanguage() : 'en';
        if (currentLang === 'en') {
            el.textContent = `Welcome back, ${dashboardData.user.name}!`;
        }
        // Add other language translations as needed
    });
}

// Load sample data for demonstration
function loadSampleData() {
    dashboardData.stats = {
        activeListings: 12,
        totalEarnings: 240000,
        totalSales: 45,
        rating: 4.8
    };
    
    dashboardData.crops = [
        {
            id: 1,
            name: 'Premium Wheat',
            type: 'wheat',
            quantity: 500,
            price: 80,
            location: 'Lahore, Punjab',
            status: 'active',
            offers: 3,
            postedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=300&h=200&fit=crop'
        },
        {
            id: 2,
            name: 'Fresh Tomatoes',
            type: 'tomato',
            quantity: 200,
            price: 120,
            location: 'Lahore, Punjab',
            status: 'pending',
            offers: 0,
            postedDate: new Date(Date.now() - 1 * 60 * 60 * 1000),
            image: 'https://images.unsplash.com/photo-1586297135537-94bc9ba060aa?w=300&h=200&fit=crop'
        }
    ];
    
    dashboardData.transactions = [
        {
            id: 1,
            date: '25 Dec',
            crop: 'Rice',
            buyer: 'Ahmed Mills',
            amount: 45000,
            status: 'completed'
        },
        {
            id: 2,
            date: '23 Dec',
            crop: 'Wheat',
            buyer: 'Karachi Traders',
            amount: 32000,
            status: 'pending'
        },
        {
            id: 3,
            date: '20 Dec',
            crop: 'Onions',
            buyer: 'Fresh Market Co.',
            amount: 18500,
            status: 'completed'
        }
    ];
    
    dashboardData.notifications = [
        {
            id: 1,
            type: 'offer',
            title: 'New offer received!',
            message: 'Rs 3,300/40kg for your wheat',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
            read: false
        },
        {
            id: 2,
            type: 'payment',
            title: 'Payment received',
            message: 'Rs 45,000 for rice sale',
            timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
            read: false
        },
        {
            id: 3,
            type: 'weather',
            title: 'Weather alert',
            message: 'Rain expected tomorrow',
            timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
            read: true
        }
    ];
}

// Initialize stats cards
function initializeStatsCards() {
    const statsCards = document.querySelectorAll('.stat-card');
    statsCards.forEach(card => {
        card.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// Update dashboard statistics
function updateDashboardStats() {
    const stats = dashboardData.stats;
    
    // Update stat numbers
    const statElements = document.querySelectorAll('.stat-number');
    if (statElements.length >= 4) {
        statElements[0].textContent = stats.activeListings;
        statElements[1].textContent = window.AgriBidsLang ? 
            window.AgriBidsLang.formatCurrency(stats.totalEarnings) : 
            `Rs ${stats.totalEarnings.toLocaleString()}`;
        statElements[2].textContent = stats.totalSales;
        statElements[3].textContent = `${stats.rating}★`;
    }
    
    // Animate stats cards
    animateStatsCards();
}

// Animate stats cards on load
function animateStatsCards() {
    const statsCards = document.querySelectorAll('.stat-card');
    statsCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.animation = 'fadeInUp 0.5s ease forwards';
        }, index * 100);
    });
}

// Update crop listings display
function updateCropListings() {
    const container = document.querySelector('.row.g-3');
    if (!container) return;
    
    container.innerHTML = '';
    
    dashboardData.crops.forEach(crop => {
        const cropCard = createCropCard(crop);
        container.appendChild(cropCard);
    });
}

// Create crop card element
function createCropCard(crop) {
    const col = document.createElement('div');
    col.className = 'col-md-6';
    
    const statusBadge = crop.status === 'active' ? 
        '<span class="badge bg-success">Active</span>' :
        '<span class="badge bg-warning">Pending</span>';
    
    const offersButton = crop.offers > 0 ?
        `<button class="btn btn-sm btn-outline-info">View Offers (${crop.offers})</button>` :
        '<button class="btn btn-sm btn-outline-secondary">No Offers Yet</button>';
    
    col.innerHTML = `
        <div class="card" data-crop-id="${crop.id}">
            <img src="${crop.image}" class="card-img-top" alt="${crop.name}">
            <div class="card-body">
                <div class="d-flex justify-content-between align-items-start mb-2">
                    <h6 class="card-title mb-0">${crop.name}</h6>
                    ${statusBadge}
                </div>
                <p class="card-text small">
                    <strong>Rs ${crop.price}/kg</strong><br>
                    <span>Quantity: ${crop.quantity}kg</span><br>
                    <span class="text-muted">Posted ${getTimeAgo(crop.postedDate)}</span>
                </p>
                <div class="d-flex gap-2">
                    <button class="btn btn-sm btn-outline-success edit-crop-btn">Edit</button>
                    ${offersButton}
                </div>
            </div>
        </div>
    `;
    
    return col;
}

// Get time ago string
function getTimeAgo(date) {
    const now = new Date();
    const diff = now - date;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    
    if (days > 0) {
        return `${days} day${days > 1 ? 's' : ''} ago`;
    } else if (hours > 0) {
        return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else {
        return 'Just now';
    }
}

// Filter crop listings
function filterCropListings(filter) {
    const cards = document.querySelectorAll('[data-crop-id]');
    
    cards.forEach(card => {
        const status = card.querySelector('.badge').textContent.toLowerCase();
        const shouldShow = filter === 'all' || 
                          (filter === 'active' && status === 'active') ||
                          (filter === 'sold' && status === 'sold');
        
        card.style.display = shouldShow ? 'block' : 'none';
    });
}

// Update recent transactions
function updateRecentTransactions() {
    const tbody = document.querySelector('table tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    dashboardData.transactions.forEach(transaction => {
        const row = document.createElement('tr');
        
        const statusClass = transaction.status === 'completed' ? 'bg-success' : 'bg-warning';
        const statusText = transaction.status === 'completed' ? 'Completed' : 'Pending';
        
        row.innerHTML = `
            <td>${transaction.date}</td>
            <td>${transaction.crop}</td>
            <td>${transaction.buyer}</td>
            <td>Rs ${transaction.amount.toLocaleString()}</td>
            <td><span class="badge ${statusClass}">${statusText}</span></td>
        `;
        
        tbody.appendChild(row);
    });
}

// Update notifications
function updateNotifications() {
    const container = document.querySelector('.list-group-flush');
    if (!container) return;
    
    container.innerHTML = '';
    
    dashboardData.notifications.forEach(notification => {
        const item = createNotificationItem(notification);
        container.appendChild(item);
    });
}

// Create notification item
function createNotificationItem(notification) {
    const item = document.createElement('div');
    item.className = 'list-group-item p-0 border-0 mb-2';
    item.setAttribute('data-notification-id', notification.id);
    
    const iconMap = {
        offer: 'bi-currency-rupee text-success',
        payment: 'bi-check-circle text-success',
        weather: 'bi-bell text-info',
        system: 'bi-info-circle text-primary'
    };
    
    const icon = iconMap[notification.type] || iconMap.system;
    
    item.innerHTML = `
        <div class="d-flex">
            <div class="flex-shrink-0">
                <i class="bi ${icon}"></i>
            </div>
            <div class="flex-grow-1 ms-2">
                <small class="fw-medium">${notification.title}</small>
                <p class="small text-muted mb-0">${notification.message}</p>
                <small class="text-muted">${getTimeAgo(notification.timestamp)}</small>
            </div>
        </div>
    `;
    
    return item;
}

// Initialize notifications
function initializeNotifications() {
    // Mark notifications as read when clicked
    document.addEventListener('click', function(e) {
        const notificationItem = e.target.closest('[data-notification-id]');
        if (notificationItem) {
            markNotificationAsRead(notificationItem.getAttribute('data-notification-id'));
        }
    });
}

// Mark notification as read
function markNotificationAsRead(notificationId) {
    const notification = dashboardData.notifications.find(n => n.id == notificationId);
    if (notification) {
        notification.read = true;
        // Update UI to reflect read status
        updateNotificationReadStatus(notificationId);
    }
}

// Update notification read status in UI
function updateNotificationReadStatus(notificationId) {
    const item = document.querySelector(`[data-notification-id="${notificationId}"]`);
    if (item) {
        item.style.opacity = '0.7';
    }
}

// Handle crop upload
function handleCropUpload(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Validate form
    if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
    }
    
    const submitBtn = form.querySelector('button[type="submit"]');
    if (window.AgriBidsMain) {
        window.AgriBidsMain.showLoading(submitBtn);
    }
    
    // Simulate upload process
    setTimeout(() => {
        // Create new crop object
        const newCrop = {
            id: Date.now(),
            name: formData.get('cropType') + ' - Premium Quality',
            type: formData.get('cropType'),
            quantity: parseInt(formData.get('quantity')),
            price: parseInt(formData.get('price')),
            location: formData.get('location'),
            status: 'pending',
            offers: 0,
            postedDate: new Date(),
            image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=300&h=200&fit=crop'
        };
        
        // Add to dashboard data
        dashboardData.crops.unshift(newCrop);
        dashboardData.stats.activeListings++;
        
        // Update UI
        updateCropListings();
        updateDashboardStats();
        
        if (window.AgriBidsMain) {
            window.AgriBidsMain.hideLoading(submitBtn);
            window.AgriBidsMain.showNotification('Crop uploaded successfully!', 'success');
        }
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('uploadCropModal'));
        modal.hide();
        
        // Reset form
        form.reset();
        form.classList.remove('was-validated');
    }, 2000);
}

// Handle edit crop
function handleEditCrop(button) {
    const card = button.closest('[data-crop-id]');
    const cropId = card.getAttribute('data-crop-id');
    const crop = dashboardData.crops.find(c => c.id == cropId);
    
    if (crop) {
        // Open edit modal or navigate to edit page
        console.log('Editing crop:', crop);
        
        if (window.AgriBidsMain) {
            window.AgriBidsMain.showNotification('Edit functionality coming soon!', 'info');
        }
    }
}

// Handle view offers
function handleViewOffers(button) {
    const card = button.closest('[data-crop-id]');
    const cropId = card.getAttribute('data-crop-id');
    const crop = dashboardData.crops.find(c => c.id == cropId);
    
    if (crop && crop.offers > 0) {
        // Show offers modal or navigate to offers page
        showOffersModal(crop);
    }
}

// Show offers modal
function showOffersModal(crop) {
    const modalHTML = `
        <div class="modal fade" id="offersModal" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Offers for ${crop.name}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="list-group">
                            <div class="list-group-item">
                                <div class="d-flex justify-content-between align-items-center">
                                    <div>
                                        <h6 class="mb-1">Ahmed Mills</h6>
                                        <p class="mb-1">Rs ${crop.price + 20}/kg for ${crop.quantity}kg</p>
                                        <small class="text-muted">2 hours ago</small>
                                    </div>
                                    <div>
                                        <button class="btn btn-success btn-sm me-2">Accept</button>
                                        <button class="btn btn-outline-secondary btn-sm">Decline</button>
                                    </div>
                                </div>
                            </div>
                            <div class="list-group-item">
                                <div class="d-flex justify-content-between align-items-center">
                                    <div>
                                        <h6 class="mb-1">Karachi Traders</h6>
                                        <p class="mb-1">Rs ${crop.price + 15}/kg for ${Math.floor(crop.quantity / 2)}kg</p>
                                        <small class="text-muted">4 hours ago</small>
                                    </div>
                                    <div>
                                        <button class="btn btn-success btn-sm me-2">Accept</button>
                                        <button class="btn btn-outline-secondary btn-sm">Decline</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing modal if any
    const existingModal = document.getElementById('offersModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = new bootstrap.Modal(document.getElementById('offersModal'));
    modal.show();
    
    // Clean up when modal is hidden
    document.getElementById('offersModal').addEventListener('hidden.bs.modal', function() {
        this.remove();
    });
}

// Handle notification click
function handleNotificationClick(item) {
    const notificationId = item.getAttribute('data-notification-id');
    markNotificationAsRead(notificationId);
    
    // Handle specific notification actions
    const notification = dashboardData.notifications.find(n => n.id == notificationId);
    if (notification) {
        switch (notification.type) {
            case 'offer':
                // Show offers for the relevant crop
                if (window.AgriBidsMain) {
                    window.AgriBidsMain.showNotification('Viewing offers...', 'info');
                }
                break;
            case 'payment':
                // Show transaction details
                if (window.AgriBidsMain) {
                    window.AgriBidsMain.showNotification('Payment details opened', 'info');
                }
                break;
            case 'weather':
                // Show weather details
                if (window.AgriBidsMain) {
                    window.AgriBidsMain.showNotification('Weather forecast opened', 'info');
                }
                break;
        }
    }
}

// Initialize weather widget
function initializeWeatherWidget() {
    // In a real app, this would fetch actual weather data
    updateWeatherWidget();
    
    // Update weather every 30 minutes
    setInterval(updateWeatherWidget, 30 * 60 * 1000);
}

// Update weather widget
function updateWeatherWidget() {
    // Simulate weather data - in real app, this would come from a weather API
    const weatherData = {
        temperature: Math.floor(Math.random() * 10) + 25, // 25-35°C
        condition: 'sunny',
        location: 'Lahore, Punjab'
    };
    
    const tempElement = document.querySelector('.dashboard-card h3');
    if (tempElement && tempElement.textContent.includes('°C')) {
        tempElement.textContent = `${weatherData.temperature}°C`;
    }
}

// Show dashboard loading state
function showDashboardLoading() {
    const statsCards = document.querySelectorAll('.stat-card');
    statsCards.forEach(card => {
        card.style.opacity = '0.5';
    });
}

// Hide dashboard loading state
function hideDashboardLoading() {
    const statsCards = document.querySelectorAll('.stat-card');
    statsCards.forEach(card => {
        card.style.opacity = '1';
    });
}

// Redirect to login
function redirectToLogin() {
    if (window.AgriBidsMain) {
        window.AgriBidsMain.showNotification('Please login to access dashboard', 'warning');
    }
    
    setTimeout(() => {
        window.location.href = '../index.html';
    }, 2000);
}

// Export dashboard functions
window.AgriBidsDashboard = {
    loadDashboardData,
    updateDashboardStats,
    updateCropListings,
    filterCropListings,
    getDashboardData: () => dashboardData
};
