// ==========================================
// AgriBids - Cart Management JavaScript
// ==========================================

let cart = JSON.parse(localStorage.getItem('agribids_cart')) || [];
let promoCode = null;
let promoDiscount = 0;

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
    
    // Clear Cart Event
    const clearCartBtn = document.getElementById('clearCartBtn');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to clear your cart? This action cannot be undone.')) {
                clearCart();
            }
        });
    }
    
    // Promo Code Event
    const applyPromoBtn = document.getElementById('applyPromoBtn');
    if (applyPromoBtn) {
        applyPromoBtn.addEventListener('click', applyPromoCode);
    }
    
    // Enter key for promo code
    const promoCodeInput = document.getElementById('promoCode');
    if (promoCodeInput) {
        promoCodeInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                applyPromoCode();
            }
        });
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
    loadRecommendedProducts();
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
    const subtotalElement = document.getElementById('subtotal');
    const deliveryChargesElement = document.getElementById('deliveryCharges');
    const totalAmountElement = document.getElementById('totalAmount');
    const cartItemCountElement = document.getElementById('cartItemCount');
    const summaryItemCountElement = document.getElementById('summaryItemCount');
    const taxAmountElement = document.getElementById('taxAmount');
    const clearCartBtn = document.getElementById('clearCartBtn');
    
    if (subtotalElement && deliveryChargesElement && totalAmountElement) {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        // Free delivery for orders above PKR 2000
        const deliveryCharges = subtotal >= 2000 ? 0 : 200;
        
        // Calculate tax (5% of subtotal)
        const tax = Math.round(subtotal * 0.05);
        
        // Apply promo discount
        const discountAmount = Math.round(subtotal * promoDiscount);
        const finalSubtotal = subtotal - discountAmount;
        
        const total = finalSubtotal + deliveryCharges;
        
        // Update all elements
        subtotalElement.textContent = `PKR ${subtotal.toLocaleString()}`;
        
        if (deliveryCharges === 0) {
            deliveryChargesElement.innerHTML = '<span class="text-success">FREE</span>';
        } else {
            deliveryChargesElement.textContent = `PKR ${deliveryCharges.toLocaleString()}`;
        }
        
        totalAmountElement.textContent = `PKR ${total.toLocaleString()}`;
        
        if (cartItemCountElement) {
            cartItemCountElement.textContent = itemCount;
        }
        
        if (summaryItemCountElement) {
            summaryItemCountElement.textContent = itemCount;
        }
        
        if (taxAmountElement) {
            taxAmountElement.textContent = `PKR ${tax.toLocaleString()}`;
        }
        
        // Show/hide clear cart button
        if (clearCartBtn) {
            clearCartBtn.style.display = cart.length > 0 ? 'inline-block' : 'none';
        }
        
        // Show promo discount if applied
        if (promoDiscount > 0) {
            const promoRow = document.querySelector('.promo-discount-row');
            if (!promoRow) {
                const discountRow = document.createElement('div');
                discountRow.className = 'promo-discount-row d-flex justify-content-between mb-2 text-success';
                discountRow.innerHTML = `
                    <span>Promo Discount (${promoCode}):</span>
                    <span>-PKR ${discountAmount.toLocaleString()}</span>
                `;
                
                const hrElement = totalAmountElement.closest('.card-body').querySelector('hr');
                hrElement.parentNode.insertBefore(discountRow, hrElement);
            }
        }
    }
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

function applyPromoCode() {
    const promoCodeInput = document.getElementById('promoCode');
    const promoMessage = document.getElementById('promoMessage');
    const code = promoCodeInput.value.trim().toUpperCase();
    
    if (!code) {
        showPromoMessage('Please enter a promo code', 'danger');
        return;
    }
    
    // Sample promo codes
    const promoCodes = {
        'SAVE10': { discount: 0.10, description: '10% off your order' },
        'WELCOME20': { discount: 0.20, description: '20% off for new customers' },
        'AGRI15': { discount: 0.15, description: '15% off on agricultural products' },
        'FREESHIP': { discount: 0.05, description: '5% off + Free shipping' }
    };
    
    if (promoCodes[code]) {
        promoCode = code;
        promoDiscount = promoCodes[code].discount;
        
        showPromoMessage(`✓ ${promoCodes[code].description} applied!`, 'success');
        promoCodeInput.disabled = true;
        document.getElementById('applyPromoBtn').textContent = 'Applied';
        document.getElementById('applyPromoBtn').disabled = true;
        
        updateCartSummary();
        showCartNotification(`Promo code ${code} applied successfully!`, 'success');
    } else {
        showPromoMessage('Invalid promo code. Please try again.', 'danger');
    }
}

// Show Promo Message
function showPromoMessage(message, type) {
    const promoMessage = document.getElementById('promoMessage');
    if (promoMessage) {
        promoMessage.className = `alert alert-${type} py-2 px-3 mb-0`;
        promoMessage.textContent = message;
        promoMessage.style.display = 'block';
        
        setTimeout(() => {
            if (type === 'danger') {
                promoMessage.style.display = 'none';
            }
        }, 3000);
    }
}

function clearCart() {
    cart = [];
    localStorage.setItem('agribids_cart', JSON.stringify(cart));
    
    // Reset promo code
    promoCode = null;
    promoDiscount = 0;
    
    const promoCodeInput = document.getElementById('promoCode');
    const applyPromoBtn = document.getElementById('applyPromoBtn');
    if (promoCodeInput) {
        promoCodeInput.value = '';
        promoCodeInput.disabled = false;
    }
    if (applyPromoBtn) {
        applyPromoBtn.textContent = 'Apply';
        applyPromoBtn.disabled = false;
    }
    
    // Remove promo discount row if exists
    const promoRow = document.querySelector('.promo-discount-row');
    if (promoRow) {
        promoRow.remove();
    }
    
    loadCartPage();
    updateCartCount();
    showCartNotification('Cart cleared successfully!', 'info');
 }
 
 // Load Recommended Products
 function loadRecommendedProducts() {
     const recommendedContainer = document.getElementById('recommendedProducts');
     if (!recommendedContainer) return;
     
     // Sample recommended products
     const recommendations = [
         {
             id: 'rec1',
             name: 'Organic Tomatoes',
             price: 150,
             image: 'https://via.placeholder.com/80x80?text=Tomato',
             rating: 4.5
         },
         {
             id: 'rec2',
             name: 'Fresh Wheat',
             price: 80,
             image: 'https://via.placeholder.com/80x80?text=Wheat',
             rating: 4.8
         }
     ];
     
     recommendedContainer.innerHTML = recommendations.map(product => `
         <div class="d-flex align-items-center mb-3 p-2 border rounded">
             <img src="${product.image}" alt="${product.name}" class="rounded me-3" style="width: 60px; height: 60px; object-fit: cover;">
             <div class="flex-grow-1">
                 <h6 class="mb-1">${product.name}</h6>
                 <div class="text-warning mb-1">
                     ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5-Math.floor(product.rating))}
                     <small class="text-muted">(${product.rating})</small>
                 </div>
                 <div class="d-flex justify-content-between align-items-center">
                     <span class="fw-bold text-success">PKR ${product.price}</span>
                     <button class="btn btn-sm btn-outline-success" onclick="addRecommendedToCart('${product.id}', '${product.name}', ${product.price}, '${product.image}')">
                         <i class="bi bi-plus"></i>
                     </button>
                 </div>
             </div>
         </div>
     `).join('');
 }
 
 // Add Recommended Product to Cart
 function addRecommendedToCart(id, name, price, image) {
     const product = {
         id: id,
         name: name,
         price: price,
         image: image,
         farmer: 'Recommended',
         location: 'Various',
         quantity: 1
     };
     
     const existingItem = cart.find(item => item.id === id);
     if (existingItem) {
         existingItem.quantity += 1;
     } else {
         cart.push(product);
     }
     
     localStorage.setItem('agribids_cart', JSON.stringify(cart));
     loadCartPage();
     updateCartCount();
     showCartNotification(`${name} added to cart!`, 'success');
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
