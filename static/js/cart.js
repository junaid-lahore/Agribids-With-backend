// ==========================================
// AgriBids - Cart Management JavaScript
// ==========================================

let cart = JSON.parse(localStorage.getItem('agribids_cart')) || [];

// Initialize cart page
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('cart.html')) {
        loadCartPage();
        setupCartEventListeners();
    }
});

function setupCartEventListeners() {
    const proceedBtn = document.getElementById('proceedToCheckout');
    if (proceedBtn) {
        proceedBtn.addEventListener('click', proceedToCheckout);
    }
}

function loadCartPage() {
    const cartContent = document.getElementById('cartContent');
    const emptyCart = document.getElementById('emptyCart');
    const cartSummary = document.getElementById('cartSummary');

    if (cart.length === 0) {
        cartContent.style.display = 'none';
        cartSummary.style.display = 'none';
        emptyCart.style.display = 'block';
        return;
    }

    emptyCart.style.display = 'none';
    cartContent.style.display = 'block';
    cartSummary.style.display = 'flex';

    displayCartItems();
    updateCartSummary();
}

function displayCartItems() {
    const cartItemsList = document.getElementById('cartItemsList');
    if (!cartItemsList) return;

    cartItemsList.innerHTML = '';

    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item border-bottom py-3';
        
        cartItem.innerHTML = `
            <div class="row align-items-center">
                <div class="col-md-2">
                    <img src="${item.image}" alt="${item.name}" class="img-fluid rounded" style="height: 80px; width: 80px; object-fit: cover;">
                </div>
                <div class="col-md-4">
                    <h6 class="mb-1 fw-bold">${item.name}</h6>
                    <small class="text-muted">${item.nameUrdu}</small><br>
                    <small class="text-muted">PKR ${item.price} per ${item.unit}</small><br>
                    <small class="text-success">
                        <i class="bi bi-person-circle"></i> ${item.farmer} | 
                        <i class="bi bi-geo-alt"></i> ${item.location}
                    </small>
                </div>
                <div class="col-md-3">
                    <div class="quantity-controls d-flex align-items-center">
                        <button class="btn btn-outline-secondary btn-sm" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">
                            <i class="bi bi-dash"></i>
                        </button>
                        <input type="number" class="form-control text-center mx-2" style="width: 60px;" value="${item.quantity}" min="1" onchange="updateCartQuantity(${item.id}, this.value)">
                        <button class="btn btn-outline-secondary btn-sm" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">
                            <i class="bi bi-plus"></i>
                        </button>
                    </div>
                </div>
                <div class="col-md-2">
                    <div class="text-end">
                        <h6 class="fw-bold text-success">PKR ${(item.price * item.quantity).toLocaleString()}</h6>
                    </div>
                </div>
                <div class="col-md-1">
                    <button class="btn btn-outline-danger btn-sm" onclick="removeFromCart(${item.id})" title="Remove from cart">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </div>
        `;

        cartItemsList.appendChild(cartItem);
    });
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryCharges = 200; // Fixed delivery charges
    const total = subtotal + deliveryCharges;

    document.getElementById('subtotal').textContent = `PKR ${subtotal.toLocaleString()}`;
    document.getElementById('deliveryCharges').textContent = `PKR ${deliveryCharges.toLocaleString()}`;
    document.getElementById('totalAmount').textContent = `PKR ${total.toLocaleString()}`;
}

function updateCartQuantity(productId, newQuantity) {
    newQuantity = parseInt(newQuantity);
    
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        localStorage.setItem('agribids_cart', JSON.stringify(cart));
        
        // Reload cart display
        displayCartItems();
        updateCartSummary();
        
        // Update cart count in navigation
        updateCartCount();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('agribids_cart', JSON.stringify(cart));
    
    // Show notification
    showCartNotification('Item removed from cart', 'info');
    
    // Reload cart page
    loadCartPage();
    updateCartCount();
}

function updateCartCount() {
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

function proceedToCheckout() {
    if (cart.length === 0) {
        showCartNotification('Your cart is empty!', 'warning');
        return;
    }

    // Store cart data for checkout
    localStorage.setItem('checkoutData', JSON.stringify({
        items: cart,
        subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        deliveryCharges: 200,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 200,
        timestamp: new Date().toISOString()
    }));

    // Redirect to checkout
    window.location.href = window.location.pathname.includes('pages/') ? '../agribid-checkout.html' : 'agribid-checkout.html';
}

function clearCart() {
    cart = [];
    localStorage.removeItem('agribids_cart');
    loadCartPage();
    updateCartCount();
    showCartNotification('Cart cleared successfully', 'success');
}

function showCartNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px; box-shadow: 0 4px 12px rgba(0,0,0,0.15);';
    
    const icon = type === 'success' ? 'bi-check-circle-fill' : 
                 type === 'warning' ? 'bi-exclamation-triangle-fill' : 
                 type === 'danger' ? 'bi-exclamation-circle-fill' : 
                 'bi-info-circle-fill';
    
    notification.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="bi ${icon} me-2"></i>
            <span>${message}</span>
        </div>
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;

    document.body.appendChild(notification);

    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 4000);
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', updateCartCount);

// Export functions for global access
window.cartManager = {
    updateCartQuantity,
    removeFromCart,
    clearCart,
    getCart: () => cart,
    getTotalItems: () => cart.reduce((sum, item) => sum + item.quantity, 0),
    getTotalValue: () => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
};
