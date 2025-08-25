// ==========================================
// AgriBids - eCommerce JavaScript
// ==========================================

// Sample product data - In a real app, this would come from an API
const products = [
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
        harvest: "2024-01-15"
    },
    {
        id: 2,
        name: "Organic Potatoes",
        nameUrdu: "��رگینک آلو",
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
        harvest: "2024-01-10"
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
        harvest: "2024-01-20"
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
        harvest: "2024-01-05"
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
        harvest: "2024-01-25"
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
        harvest: "2024-01-12"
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
        rating: 4.6,
        inStock: true,
        harvest: "2024-01-18"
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
        rating: 4.7,
        inStock: true,
        harvest: "2024-01-22"
    },
    {
        id: 9,
        name: "Wheat Flour",
        nameUrdu: "گندم کا آٹا",
        price: 120,
        originalPrice: 140,
        unit: "kg",
        category: "grains",
        image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop",
        description: "Fine quality wheat flour for baking and cooking.",
        farmer: "Tariq Mahmood",
        location: "Punjab",
        rating: 4.5,
        inStock: true,
        harvest: "2024-01-08"
    },
    {
        id: 10,
        name: "Fresh Carrots",
        nameUrdu: "تازہ گاجر",
        price: 100,
        originalPrice: 130,
        unit: "kg",
        category: "vegetables",
        image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400&h=300&fit=crop",
        description: "Crunchy and sweet carrots, rich in vitamins.",
        farmer: "Noor Fatima",
        location: "KPK",
        rating: 4.6,
        inStock: true,
        harvest: "2024-01-14"
    },
    {
        id: 11,
        name: "Fresh Spinach",
        nameUrdu: "تازہ پالک",
        price: 60,
        originalPrice: 80,
        unit: "bundle",
        category: "vegetables",
        image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=300&fit=crop",
        description: "Fresh green spinach leaves, perfect for healthy meals.",
        farmer: "Ayesha Khan",
        location: "Sindh",
        rating: 4.3,
        inStock: true,
        harvest: "2024-01-20"
    },
    {
        id: 12,
        name: "Sweet Apples",
        nameUrdu: "میٹھے سیب",
        price: 250,
        originalPrice: 300,
        unit: "kg",
        category: "fruits",
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop",
        description: "Crisp and sweet apples from northern areas.",
        farmer: "Shahid Iqbal",
        location: "KPK",
        rating: 4.8,
        inStock: true,
        harvest: "2024-01-16"
    },
    {
        id: 13,
        name: "Yellow Corn",
        nameUrdu: "پیلا مکئی",
        price: 80,
        originalPrice: 100,
        unit: "kg",
        category: "grains",
        image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400&h=300&fit=crop",
        description: "Fresh yellow corn kernels, naturally sweet.",
        farmer: "Imran Ali",
        location: "Punjab",
        rating: 4.4,
        inStock: true,
        harvest: "2024-01-11"
    },
    {
        id: 14,
        name: "Farm Eggs",
        nameUrdu: "فارم کے انڈے",
        price: 300,
        originalPrice: 350,
        unit: "dozen",
        category: "dairy",
        image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=300&fit=crop",
        description: "Fresh farm eggs from free-range chickens.",
        farmer: "Rashid Ahmed",
        location: "Balochistan",
        rating: 4.7,
        inStock: true,
        harvest: "2024-01-24"
    },
    {
        id: 15,
        name: "Fresh Lemons",
        nameUrdu: "تازہ لیموں",
        price: 120,
        originalPrice: 150,
        unit: "dozen",
        category: "fruits",
        image: "https://images.unsplash.com/photo-1590502593747-42a4e833d2f0?w=400&h=300&fit=crop",
        description: "Juicy lemons perfect for cooking and drinks.",
        farmer: "Khadija Bibi",
        location: "Sindh",
        rating: 4.5,
        inStock: true,
        harvest: "2024-01-19"
    },
    {
        id: 16,
        name: "Fresh Cauliflower",
        nameUrdu: "تازہ گوبھی",
        price: 100,
        originalPrice: 120,
        unit: "piece",
        category: "vegetables",
        image: "https://images.unsplash.com/photo-1568584711075-3d0971b7ef3a?w=400&h=300&fit=crop",
        description: "Fresh white cauliflower heads, perfect for curry.",
        farmer: "Salman Khan",
        location: "Punjab",
        rating: 4.6,
        inStock: true,
        harvest: "2024-01-17"
    },
    {
        id: 17,
        name: "Red Kidney Beans",
        nameUrdu: "راجمہ",
        price: 180,
        originalPrice: 220,
        unit: "kg",
        category: "grains",
        image: "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=400&h=300&fit=crop",
        description: "Premium quality kidney beans, high in protein.",
        farmer: "Nasir Mahmood",
        location: "KPK",
        rating: 4.4,
        inStock: true,
        harvest: "2024-01-09"
    },
    {
        id: 18,
        name: "Fresh Yogurt",
        nameUrdu: "تازہ دہی",
        price: 120,
        originalPrice: 150,
        unit: "kg",
        category: "dairy",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop",
        description: "Homemade fresh yogurt, thick and creamy.",
        farmer: "Rafia Sultana",
        location: "Punjab",
        rating: 4.8,
        inStock: true,
        harvest: "2024-01-25"
    },
    {
        id: 19,
        name: "Fresh Cucumbers",
        nameUrdu: "تازہ کھیرا",
        price: 80,
        originalPrice: 100,
        unit: "kg",
        category: "vegetables",
        image: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=400&h=300&fit=crop",
        description: "Crisp and refreshing cucumbers for salads.",
        farmer: "Bilal Ahmed",
        location: "Sindh",
        rating: 4.3,
        inStock: true,
        harvest: "2024-01-21"
    },
    {
        id: 20,
        name: "Sweet Bananas",
        nameUrdu: "میٹھے کیلے",
        price: 150,
        originalPrice: 180,
        unit: "dozen",
        category: "fruits",
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop",
        description: "Ripe and sweet bananas, perfect for healthy snacking.",
        farmer: "Amina Khatoon",
        location: "Sindh",
        rating: 4.7,
        inStock: true,
        harvest: "2024-01-23"
    }
];

// Cart management
let cart = JSON.parse(localStorage.getItem('agribids_cart')) || [];
let filteredProducts = [...products];
let currentFilter = 'all';
let currentSort = 'name';

// DOM elements
let productsContainer, cartCount, searchInput, filterButtons, sortSelect;

// Initialize eCommerce functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    loadProducts();
    updateCartUI();
    setupEventListeners();
});

function initializeElements() {
    productsContainer = document.getElementById('productsContainer');
    cartCount = document.getElementById('cartCount');
    searchInput = document.getElementById('searchInput');
    filterButtons = document.querySelectorAll('.filter-btn');
    sortSelect = document.getElementById('sortProducts');
}

function setupEventListeners() {
    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 300));
    }

    // Filter buttons
    if (filterButtons) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', handleFilter);
        });
    }

    // Sort functionality
    if (sortSelect) {
        sortSelect.addEventListener('change', handleSort);
    }

    // Load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreProducts);
    }
}

function loadProducts(startIndex = 0, count = 20) {
    if (!productsContainer) return;

    // Apply filters and sorting
    applyFiltersAndSort();

    // Load products
    const productsToShow = filteredProducts.slice(startIndex, startIndex + count);
    
    if (startIndex === 0) {
        productsContainer.innerHTML = '';
    }

    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsContainer.appendChild(productCard);
    });

    // Show/hide load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.style.display = (startIndex + count >= filteredProducts.length) ? 'none' : 'block';
    }
}

function createProductCard(product) {
    const productDiv = document.createElement('div');
    productDiv.className = 'col-lg-3 col-md-4 col-sm-6 mb-4';
    productDiv.setAttribute('data-filter-item', product.category);

    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

    productDiv.innerHTML = `
        <div class="card product-card h-100 border-0 shadow-sm">
            <div class="position-relative">
                <img src="${product.image}" class="card-img-top product-image" alt="${product.name}" style="height: 200px; object-fit: cover;">
                <span class="badge bg-success position-absolute top-0 start-0 m-2">${discount}% OFF</span>
                <div class="product-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center">
                    <button class="btn btn-light btn-sm me-2" onclick="viewProduct(${product.id})" title="View Details">
                        <i class="bi bi-eye"></i>
                    </button>
                    <button class="btn btn-success btn-sm" onclick="addToCart(${product.id})" title="Add to Cart">
                        <i class="bi bi-cart-plus"></i>
                    </button>
                </div>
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
                <p class="card-text small text-muted">${product.description.substring(0, 60)}...</p>
                <div class="mt-auto">
                    <div class="d-flex align-items-center justify-content-between mb-2">
                        <div>
                            <span class="h6 fw-bold text-success">PKR ${product.price}</span>
                            <small class="text-muted text-decoration-line-through ms-1">PKR ${product.originalPrice}</small>
                        </div>
                        <small class="text-muted">per ${product.unit}</small>
                    </div>
                    <div class="d-flex align-items-center justify-content-between small text-muted">
                        <span><i class="bi bi-person-circle"></i> ${product.farmer}</span>
                        <span><i class="bi bi-geo-alt"></i> ${product.location}</span>
                    </div>
                    <button class="btn btn-success w-100 mt-2" onclick="addToCart(${product.id})">
                        <i class="bi bi-cart-plus me-2"></i>Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;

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

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    localStorage.setItem('agribids_cart', JSON.stringify(cart));
    updateCartUI();
    
    // Show notification with options
    showCartNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('agribids_cart', JSON.stringify(cart));
    updateCartUI();
    
    // Reload cart page if we're on it
    if (window.location.pathname.includes('cart.html')) {
        loadCartPage();
    }
}

function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        localStorage.setItem('agribids_cart', JSON.stringify(cart));
        updateCartUI();
        
        // Update cart page if we're on it
        if (window.location.pathname.includes('cart.html')) {
            loadCartPage();
        }
    }
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Update cart count badge
    const cartBadges = document.querySelectorAll('#cartCount, .cart-badge');
    cartBadges.forEach(badge => {
        if (totalItems > 0) {
            badge.style.display = 'inline-block';
            badge.textContent = totalItems;
        } else {
            badge.style.display = 'none';
        }
    });
}

function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        localStorage.setItem('selectedProduct', JSON.stringify(product));
        window.location.href = window.location.pathname.includes('pages/') ? '../agribid-product.html' : 'agribid-product.html';
    }
}

function handleSearch() {
    const query = searchInput.value.toLowerCase();
    
    if (query === '') {
        filteredProducts = products.filter(product => 
            currentFilter === 'all' || product.category === currentFilter
        );
    } else {
        filteredProducts = products.filter(product => {
            const matchesCategory = currentFilter === 'all' || product.category === currentFilter;
            const matchesSearch = product.name.toLowerCase().includes(query) ||
                                product.nameUrdu.includes(query) ||
                                product.description.toLowerCase().includes(query) ||
                                product.farmer.toLowerCase().includes(query) ||
                                product.location.toLowerCase().includes(query);
            return matchesCategory && matchesSearch;
        });
    }
    
    loadProducts();
}

function handleFilter(event) {
    const filter = event.target.getAttribute('data-filter');
    currentFilter = filter;

    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Apply filter
    applyFiltersAndSort();
    loadProducts();
}

function handleSort(event) {
    currentSort = event.target.value;
    applyFiltersAndSort();
    loadProducts();
}

function applyFiltersAndSort() {
    // Apply category filter
    if (currentFilter === 'all') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product => product.category === currentFilter);
    }

    // Apply search filter if search input exists and has value
    if (searchInput && searchInput.value.trim()) {
        const query = searchInput.value.toLowerCase();
        filteredProducts = filteredProducts.filter(product => 
            product.name.toLowerCase().includes(query) ||
            product.nameUrdu.includes(query) ||
            product.description.toLowerCase().includes(query) ||
            product.farmer.toLowerCase().includes(query) ||
            product.location.toLowerCase().includes(query)
        );
    }

    // Apply sorting
    switch (currentSort) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            filteredProducts.sort((a, b) => new Date(b.harvest) - new Date(a.harvest));
            break;
        case 'name':
        default:
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }
}

function loadMoreProducts() {
    const currentCount = document.querySelectorAll('#productsContainer .col-lg-3').length;
    loadProducts(currentCount, 8);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';

    notification.innerHTML = `
        <i class="bi ${type === 'success' ? 'bi-check-circle' : 'bi-info-circle'} me-2"></i>
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

function showCartNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'alert alert-success alert-dismissible fade show position-fixed';
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 350px;';

    notification.innerHTML = `
        <div class="d-flex align-items-center mb-2">
            <i class="bi bi-check-circle me-2"></i>
            <span>${message}</span>
            <button type="button" class="btn-close ms-auto" onclick="this.parentElement.parentElement.remove()"></button>
        </div>
        <div class="d-flex gap-2">
            <button type="button" class="btn btn-outline-success btn-sm" onclick="this.parentElement.parentElement.remove()">
                <i class="bi bi-arrow-left me-1"></i>Continue Shopping
            </button>
            <button type="button" class="btn btn-success btn-sm" onclick="window.location.href='/cart/'">
                <i class="bi bi-cart me-1"></i>View Cart
            </button>
        </div>
    `;

    document.body.appendChild(notification);

    // Auto remove after 10 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 10000);
}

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

// Load products on homepage
function loadHomepageProducts() {
    const homeProductsGrid = document.getElementById('productsGrid');
    if (!homeProductsGrid) return;

    // Show first 8 products on homepage
    const featuredProducts = products.slice(0, 8);
    
    featuredProducts.forEach(product => {
        const productCard = createProductCard(product);
        homeProductsGrid.appendChild(productCard);
    });
}

// Initialize homepage products if we're on the homepage
if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
    document.addEventListener('DOMContentLoaded', loadHomepageProducts);
}

// Export functions for global use
window.eCommerce = {
    addToCart,
    removeFromCart,
    updateQuantity,
    viewProduct,
    getCart: () => cart,
    getProducts: () => products
};
