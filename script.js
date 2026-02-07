// Product Data
const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        category: "electronics",
        price: 79.99,
        originalPrice: 129.99,
        emoji: "🎧",
        description: "Premium wireless headphones with noise cancellation"
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        category: "electronics",
        price: 199.99,
        originalPrice: 299.99,
        emoji: "⌚",
        description: "Advanced smartwatch with health tracking features"
    },
    {
        id: 3,
        name: "Laptop Stand Aluminum",
        category: "electronics",
        price: 49.99,
        originalPrice: 79.99,
        emoji: "💻",
        description: "Ergonomic aluminum laptop stand"
    },
    {
        id: 4,
        name: "USB-C Hub 7-in-1",
        category: "electronics",
        price: 39.99,
        originalPrice: 59.99,
        emoji: "🔌",
        description: "Multi-port USB-C hub for all your devices"
    },
    {
        id: 5,
        name: "Portable Charger 20000mAh",
        category: "electronics",
        price: 34.99,
        originalPrice: 49.99,
        emoji: "🔋",
        description: "High-capacity portable power bank"
    },
    {
        id: 6,
        name: "Wireless Mouse",
        category: "electronics",
        price: 29.99,
        originalPrice: 44.99,
        emoji: "🖱️",
        description: "Ergonomic wireless mouse with precision tracking"
    },
    {
        id: 7,
        name: "Classic Cotton T-Shirt",
        category: "clothing",
        price: 24.99,
        originalPrice: 34.99,
        emoji: "👕",
        description: "Comfortable 100% cotton t-shirt"
    },
    {
        id: 8,
        name: "Denim Jeans Premium",
        category: "clothing",
        price: 59.99,
        originalPrice: 89.99,
        emoji: "👖",
        description: "Classic fit premium denim jeans"
    },
    {
        id: 9,
        name: "Running Shoes",
        category: "clothing",
        price: 89.99,
        originalPrice: 129.99,
        emoji: "👟",
        description: "Lightweight running shoes with cushioning"
    },
    {
        id: 10,
        name: "Winter Jacket",
        category: "clothing",
        price: 119.99,
        originalPrice: 179.99,
        emoji: "🧥",
        description: "Warm insulated winter jacket"
    },
    {
        id: 11,
        name: "Casual Sneakers",
        category: "clothing",
        price: 69.99,
        originalPrice: 99.99,
        emoji: "👟",
        description: "Comfortable casual sneakers"
    },
    {
        id: 12,
        name: "Wool Sweater",
        category: "clothing",
        price: 54.99,
        originalPrice: 79.99,
        emoji: "🧶",
        description: "Soft merino wool sweater"
    },
    {
        id: 13,
        name: "Indoor Plant Pot Set",
        category: "home",
        price: 34.99,
        originalPrice: 49.99,
        emoji: "🪴",
        description: "Modern ceramic plant pots set of 3"
    },
    {
        id: 14,
        name: "LED Desk Lamp",
        category: "home",
        price: 44.99,
        originalPrice: 69.99,
        emoji: "💡",
        description: "Adjustable LED desk lamp with USB port"
    },
    {
        id: 15,
        name: "Throw Pillows (2 Pack)",
        category: "home",
        price: 39.99,
        originalPrice: 59.99,
        emoji: "🛋️",
        description: "Decorative throw pillows for living room"
    },
    {
        id: 16,
        name: "Wall Clock Modern",
        category: "home",
        price: 29.99,
        originalPrice: 44.99,
        emoji: "🕐",
        description: "Minimalist wall clock"
    },
    {
        id: 17,
        name: "Scented Candles Set",
        category: "home",
        price: 24.99,
        originalPrice: 39.99,
        emoji: "🕯️",
        description: "Aromatic scented candles set"
    },
    {
        id: 18,
        name: "Cozy Blanket",
        category: "home",
        price: 49.99,
        originalPrice: 74.99,
        emoji: "🛏️",
        description: "Ultra-soft microfiber blanket"
    },
    {
        id: 19,
        name: "Yoga Mat Premium",
        category: "sports",
        price: 34.99,
        originalPrice: 49.99,
        emoji: "🧘",
        description: "Non-slip yoga mat with carrying strap"
    },
    {
        id: 20,
        name: "Adjustable Dumbbells",
        category: "sports",
        price: 149.99,
        originalPrice: 219.99,
        emoji: "🏋️",
        description: "Space-saving adjustable weight dumbbells"
    },
    {
        id: 21,
        name: "Resistance Bands Set",
        category: "sports",
        price: 24.99,
        originalPrice: 39.99,
        emoji: "💪",
        description: "Complete resistance bands set with guide"
    },
    {
        id: 22,
        name: "Basketball Official",
        category: "sports",
        price: 29.99,
        originalPrice: 44.99,
        emoji: "🏀",
        description: "Official size indoor/outdoor basketball"
    },
    {
        id: 23,
        name: "Tennis Racket Pro",
        category: "sports",
        price: 89.99,
        originalPrice: 129.99,
        emoji: "🎾",
        description: "Professional grade tennis racket"
    },
    {
        id: 24,
        name: "Water Bottle Insulated",
        category: "sports",
        price: 19.99,
        originalPrice: 29.99,
        emoji: "🍶",
        description: "Double-wall insulated water bottle"
    }
];

// Cart State
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartSummary = document.getElementById('cartSummary');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckout = document.getElementById('closeCheckout');
const checkoutForm = document.getElementById('checkoutForm');
const successModal = document.getElementById('successModal');
const orderNumber = document.getElementById('orderNumber');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadCartFromStorage();
    renderProducts(products);
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    cartBtn.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartModal);
    closeCheckout.addEventListener('click', closeCheckoutModal);
    checkoutForm.addEventListener('submit', processCheckout);
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    // Close modal on outside click
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) closeCartModal();
    });
    
    checkoutModal.addEventListener('click', (e) => {
        if (e.target === checkoutModal) closeCheckoutModal();
    });
    
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) closeSuccessModal();
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });
}

// Render Products
function renderProducts(productsToRender) {
    productsGrid.innerHTML = productsToRender.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">
                    $${product.price.toFixed(2)}
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Search Products
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    renderProducts(filteredProducts);
}

// Filter by Category
function filterByCategory() {
    const category = document.getElementById('categoryFilter').value;
    const filteredProducts = category === 'all'
        ? products
        : products.filter(product => product.category === category);
    renderProducts(filteredProducts);
}

// Filter Products (from category cards)
function filterProducts(category) {
    document.getElementById('categoryFilter').value = category;
    filterByCategory();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Sort Products
function sortProducts() {
    const sortValue = document.getElementById('sortFilter').value;
    let sortedProducts = [...products];
    
    switch (sortValue) {
        case 'price-low':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            sortedProducts = products;
    }
    
    renderProducts(sortedProducts);
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartUI();
    saveCartToStorage();
    
    // Show feedback
    showNotification('Product added to cart!');
}

// Update Cart UI
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartSummary.style.display = 'none';
    } else {
        cartEmpty.style.display = 'none';
        cartSummary.style.display = 'block';
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `$${total.toFixed(2)}`;
    }
    
    renderCartItems();
}

// Render Cart Items
function renderCartItems() {
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-image">${item.emoji}</div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="cart-item-qty">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>
    `).join('');
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
            saveCartToStorage();
        }
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    saveCartToStorage();
}

// Open Cart Modal
function openCart() {
    cartModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Cart Modal
function closeCartModal() {
    cartModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Show Checkout
function showCheckout() {
    if (cart.length === 0) return;
    
    closeCartModal();
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 5.00;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('orderTotal').textContent = `$${total.toFixed(2)}`;
    
    checkoutModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Checkout Modal
function closeCheckoutModal() {
    checkoutModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Process Checkout
function processCheckout(e) {
    e.preventDefault();
    
    // Generate order number
    const orderNum = 'ORD-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 4).toUpperCase();
    orderNumber.textContent = orderNum;
    
    // Show success modal
    closeCheckoutModal();
    successModal.classList.add('active');
    
    // Clear cart
    cart = [];
    updateCartUI();
    saveCartToStorage();
}

// Close Success Modal
function closeSuccessModal() {
    successModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    mobileMenu.classList.toggle('active');
}

// Show Notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    // Add animation style
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Local Storage
function saveCartToStorage() {
    localStorage.setItem('shopEasyCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('shopEasyCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}
