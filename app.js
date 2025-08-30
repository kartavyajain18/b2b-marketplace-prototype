// Application Data
const appData = {
    products: [
        {
            id: 1,
            name: "Industrial Steel Pipes",
            category: "Construction Materials", 
            sellers: [
                {sellerId: 1, sellerName: "SteelCorp Industries", price: 2500, stock: 500, rating: 4.8},
                {sellerId: 2, sellerName: "Metro Steel Ltd", price: 2350, stock: 300, rating: 4.6}
            ],
            description: "High-grade industrial steel pipes for construction projects",
            image: "🏗️"
        },
        {
            id: 2,
            name: "Electronic Components Kit",
            category: "Electronics",
            sellers: [
                {sellerId: 3, sellerName: "ElectroMax Solutions", price: 1200, stock: 150, rating: 4.9},
                {sellerId: 4, sellerName: "TechParts India", price: 1180, stock: 200, rating: 4.7}
            ],
            description: "Complete electronic components kit for manufacturing",
            image: "⚡"
        },
        {
            id: 3,
            name: "Industrial Chemicals",
            category: "Chemicals",
            sellers: [
                {sellerId: 5, sellerName: "ChemTech Solutions", price: 850, stock: 75, rating: 4.5}
            ],
            description: "High-purity industrial chemicals for manufacturing processes", 
            image: "🧪"
        }
    ],
    buyers: [
        {
            id: 1,
            name: "ABC Manufacturing Ltd",
            email: "contact@abcmfg.com",
            subscriptionStatus: "Active",
            subscriptionExpiry: "2025-12-30",
            totalOrders: 45,
            totalSpent: 125000
        },
        {
            id: 2, 
            name: "XYZ Industries",
            email: "orders@xyzind.com",
            subscriptionStatus: "Active",
            subscriptionExpiry: "2025-10-15",
            totalOrders: 32,
            totalSpent: 89000
        }
    ],
    sellers: [
        {
            id: 1,
            name: "SteelCorp Industries",
            email: "sales@steelcorp.com",
            status: "Approved",
            kycStatus: "Verified",
            totalSales: 256000,
            pendingPayouts: 15000,
            productsCount: 8
        },
        {
            id: 2,
            name: "Metro Steel Ltd", 
            email: "info@metrosteel.com",
            status: "Approved",
            kycStatus: "Verified", 
            totalSales: 184000,
            pendingPayouts: 8500,
            productsCount: 12
        },
        {
            id: 3,
            name: "ElectroMax Solutions",
            email: "contact@electromax.com", 
            status: "Approved",
            kycStatus: "Verified",
            totalSales: 95000,
            pendingPayouts: 5200,
            productsCount: 6
        }
    ],
    transactions: [
        {
            id: "TXN001",
            buyerId: 1,
            sellerId: 1,
            productId: 1,
            amount: 25000,
            commission: 2500,
            sellerPayout: 22500,
            status: "Completed",
            date: "2024-08-15"
        },
        {
            id: "TXN002", 
            buyerId: 2,
            sellerId: 3,
            productId: 2,
            amount: 12000,
            commission: 1200,
            sellerPayout: 10800,
            status: "Pending Approval",
            date: "2024-08-25"
        }
    ],
    chatMessages: [
        {
            id: 1,
            buyerId: 1,
            sellerId: 1,
            buyerName: "ABC Manufacturing Ltd",
            sellerName: "SteelCorp Industries",
            messages: [
                {sender: "buyer", message: "Hi, I need bulk steel pipes for my construction project.", timestamp: "2024-08-20 10:30"},
                {sender: "seller", message: "Hello! We have industrial steel pipes in stock. What quantity do you need?", timestamp: "2024-08-20 10:35"},
                {sender: "buyer", message: "Around 500 units. Can you provide a quote?", timestamp: "2024-08-20 10:40"}
            ]
        }
    ],
    platformStats: {
        totalBuyers: 156,
        totalSellers: 89,
        totalTransactions: 1247,
        totalRevenue: 2450000,
        totalCommissions: 245000,
        monthlyGrowth: 15.8
    }
};

// Application State
let currentUser = null;
let currentView = 'dashboard';
let shoppingCart = [];
let isAuthModalOpen = false;
let isRegistering = false;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    showLandingPage();
});

// Event Listeners
function initializeEventListeners() {
    // Landing page events
    document.getElementById('login-btn').addEventListener('click', () => openAuthModal('login'));
    document.getElementById('register-btn').addEventListener('click', () => openAuthModal('register'));
    
    // Role selection
    document.querySelectorAll('.role-card').forEach(card => {
        card.addEventListener('click', function() {
            const role = this.getAttribute('data-role');
            openAuthModal('register', role);
        });
    });

    // Auth modal events
    document.getElementById('auth-form').addEventListener('submit', handleAuth);
    document.getElementById('auth-switch').addEventListener('click', toggleAuthMode);
    document.getElementById('pay-subscription').addEventListener('click', handleSubscriptionPayment);

    // Navigation
    document.getElementById('logout-btn').addEventListener('click', logout);

    // Modal close events
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', closeModal);
    });

    // Product modal events
    document.getElementById('add-product-form').addEventListener('submit', handleAddProduct);

    // Chat events
    document.getElementById('send-message').addEventListener('click', sendMessage);
    document.getElementById('message-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Close modals when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModal();
        }
    });
}

// Authentication Functions
function openAuthModal(mode, role = '') {
    const modal = document.getElementById('auth-modal');
    const title = document.getElementById('auth-title');
    const submitBtn = document.getElementById('auth-submit');
    const switchText = document.getElementById('auth-switch-text');
    const switchBtn = document.getElementById('auth-switch');
    const roleGroup = document.getElementById('role-group');
    const roleSelect = document.getElementById('role');

    isRegistering = mode === 'register';
    
    if (isRegistering) {
        title.textContent = 'Register';
        submitBtn.textContent = 'Register';
        switchText.textContent = 'Already have an account?';
        switchBtn.textContent = 'Login here';
        roleGroup.style.display = 'block';
        if (role) {
            roleSelect.value = role;
        }
    } else {
        title.textContent = 'Login';
        submitBtn.textContent = 'Login';
        switchText.textContent = "Don't have an account?";
        switchBtn.textContent = 'Register here';
        roleGroup.style.display = 'none';
    }

    modal.classList.remove('hidden');
    isAuthModalOpen = true;
}

function toggleAuthMode() {
    isRegistering = !isRegistering;
    openAuthModal(isRegistering ? 'register' : 'login');
}

function handleAuth(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;

    if (isRegistering && !role) {
        showMessage('Please select a role', 'error');
        return;
    }

    showLoading();

    // Simulate API call
    setTimeout(() => {
        hideLoading();
        
        if (isRegistering) {
            // For buyers, show subscription modal
            if (role === 'buyer') {
                closeModal();
                document.getElementById('subscription-modal').classList.remove('hidden');
                return;
            }
            // For sellers and admins, proceed with login
            completeRegistration(email, role);
        } else {
            // Login logic
            login(email);
        }
    }, 1000);
}

function completeRegistration(email, role) {
    // Create user based on role
    if (role === 'buyer') {
        currentUser = {
            id: Date.now(),
            name: email.split('@')[0],
            email: email,
            role: 'buyer',
            subscriptionStatus: 'Active'
        };
    } else if (role === 'seller') {
        currentUser = {
            id: Date.now(),
            name: email.split('@')[0],
            email: email,
            role: 'seller',
            status: 'Pending Approval'
        };
    } else {
        currentUser = {
            id: 1,
            name: 'Admin',
            email: email,
            role: 'admin'
        };
    }

    closeModal();
    showMessage('Registration successful!', 'success');
    initializeApp();
}

function login(email) {
    // Simulate login - determine role based on email or default to admin
    let role = 'admin';
    let userData = { id: 1, name: 'Admin', email: email, role: 'admin' };
    
    if (email.includes('buyer')) {
        role = 'buyer';
        userData = { id: 1, name: 'ABC Manufacturing Ltd', email: email, role: 'buyer', subscriptionStatus: 'Active' };
    } else if (email.includes('seller')) {
        role = 'seller';
        userData = { id: 1, name: 'SteelCorp Industries', email: email, role: 'seller', status: 'Approved' };
    }

    currentUser = userData;
    closeModal();
    showMessage('Login successful!', 'success');
    initializeApp();
}

function handleSubscriptionPayment() {
    showLoading();
    
    // Simulate Razorpay payment
    setTimeout(() => {
        hideLoading();
        const email = document.getElementById('email').value;
        
        currentUser = {
            id: Date.now(),
            name: email.split('@')[0],
            email: email,
            role: 'buyer',
            subscriptionStatus: 'Active',
            subscriptionExpiry: '2025-12-30'
        };

        closeModal();
        showMessage('Payment successful! Welcome to B2B Marketplace!', 'success');
        initializeApp();
    }, 2000);
}

// Application Initialization
function initializeApp() {
    hideElement('landing-page');
    showElement('app');
    setupNavigation();
    showView('dashboard');
    updateUserName();
}

function setupNavigation() {
    const navMenu = document.getElementById('nav-menu');
    const menuItems = getMenuItemsForRole(currentUser.role);
    
    navMenu.innerHTML = menuItems.map(item => 
        `<div class="nav-item" onclick="showView('${item.view}')">${item.label}</div>`
    ).join('');

    // Set first item as active
    if (navMenu.children.length > 0) {
        navMenu.children[0].classList.add('active');
    }
}

function getMenuItemsForRole(role) {
    const menus = {
        buyer: [
            { label: 'Dashboard', view: 'dashboard' },
            { label: 'Browse Products', view: 'products' },
            { label: 'Cart', view: 'cart' },
            { label: 'Orders', view: 'orders' },
            { label: 'Chat', view: 'chat' }
        ],
        seller: [
            { label: 'Dashboard', view: 'dashboard' },
            { label: 'My Products', view: 'products' },
            { label: 'Orders', view: 'orders' },
            { label: 'Analytics', view: 'analytics' },
            { label: 'Chat', view: 'chat' }
        ],
        admin: [
            { label: 'Dashboard', view: 'dashboard' },
            { label: 'Users', view: 'users' },
            { label: 'Transactions', view: 'orders' },
            { label: 'Analytics', view: 'analytics' },
            { label: 'Settings', view: 'settings' }
        ]
    };
    
    return menus[role] || [];
}

function updateUserName() {
    document.getElementById('user-name').textContent = currentUser.name;
}

// View Management
function showView(viewName) {
    // Update navigation
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    event?.target?.classList.add('active');

    // Hide all views
    document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
    
    // Show selected view
    document.getElementById(viewName).classList.add('active');
    currentView = viewName;

    // Load view content
    loadViewContent(viewName);
}

function loadViewContent(viewName) {
    switch (viewName) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'products':
            loadProducts();
            break;
        case 'cart':
            loadCart();
            break;
        case 'orders':
            loadOrders();
            break;
        case 'chat':
            loadChat();
            break;
        case 'analytics':
            loadAnalytics();
            break;
        case 'users':
            loadUsers();
            break;
        case 'settings':
            loadSettings();
            break;
    }
}

// Dashboard Functions
function loadDashboard() {
    const content = document.getElementById('dashboard-content');
    
    if (currentUser.role === 'buyer') {
        content.innerHTML = getBuyerDashboard();
    } else if (currentUser.role === 'seller') {
        content.innerHTML = getSellerDashboard();
    } else if (currentUser.role === 'admin') {
        content.innerHTML = getAdminDashboard();
    }
}

function getBuyerDashboard() {
    const buyer = appData.buyers[0]; // Use first buyer as example
    return `
        <div class="dashboard-grid">
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Total Orders</h4>
                    <span class="stat-icon">📦</span>
                </div>
                <h2 class="stat-value">${buyer.totalOrders}</h2>
                <div class="stat-change positive">+5 this month</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Total Spent</h4>
                    <span class="stat-icon">💰</span>
                </div>
                <h2 class="stat-value">₹${buyer.totalSpent.toLocaleString()}</h2>
                <div class="stat-change positive">+12% from last month</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Active Cart Items</h4>
                    <span class="stat-icon">🛒</span>
                </div>
                <h2 class="stat-value">${shoppingCart.length}</h2>
                <div class="stat-change">Ready for checkout</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Subscription</h4>
                    <span class="stat-icon">⭐</span>
                </div>
                <h2 class="stat-value">${buyer.subscriptionStatus}</h2>
                <div class="stat-change">Expires: ${buyer.subscriptionExpiry}</div>
            </div>
        </div>
        <div class="card">
            <div class="card__body">
                <h3>Recent Activity</h3>
                <div class="data-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Product</th>
                                <th>Seller</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Aug 15, 2024</td>
                                <td>Industrial Steel Pipes</td>
                                <td>SteelCorp Industries</td>
                                <td>₹25,000</td>
                                <td><span class="status status--success">Completed</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function getSellerDashboard() {
    const seller = appData.sellers[0]; // Use first seller as example
    return `
        <div class="dashboard-grid">
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Total Sales</h4>
                    <span class="stat-icon">💰</span>
                </div>
                <h2 class="stat-value">₹${seller.totalSales.toLocaleString()}</h2>
                <div class="stat-change positive">+8% this month</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Pending Payouts</h4>
                    <span class="stat-icon">⏳</span>
                </div>
                <h2 class="stat-value">₹${seller.pendingPayouts.toLocaleString()}</h2>
                <div class="stat-change">Awaiting approval</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Products</h4>
                    <span class="stat-icon">📦</span>
                </div>
                <h2 class="stat-value">${seller.productsCount}</h2>
                <div class="stat-change">Active listings</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Account Status</h4>
                    <span class="stat-icon">✅</span>
                </div>
                <h2 class="stat-value">${seller.status}</h2>
                <div class="stat-change">KYC: ${seller.kycStatus}</div>
            </div>
        </div>
        <div class="card">
            <div class="card__body">
                <h3>Sales Overview</h3>
                <div class="chart-container" style="position: relative; height: 300px;">
                    <canvas id="sales-chart"></canvas>
                </div>
            </div>
        </div>
    `;
}

function getAdminDashboard() {
    const stats = appData.platformStats;
    return `
        <div class="dashboard-grid">
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Total Revenue</h4>
                    <span class="stat-icon">💰</span>
                </div>
                <h2 class="stat-value">₹${stats.totalRevenue.toLocaleString()}</h2>
                <div class="stat-change positive">+${stats.monthlyGrowth}% growth</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Total Commissions</h4>
                    <span class="stat-icon">💵</span>
                </div>
                <h2 class="stat-value">₹${stats.totalCommissions.toLocaleString()}</h2>
                <div class="stat-change positive">Platform earnings</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Active Buyers</h4>
                    <span class="stat-icon">🏢</span>
                </div>
                <h2 class="stat-value">${stats.totalBuyers}</h2>
                <div class="stat-change positive">+12 this month</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Active Sellers</h4>
                    <span class="stat-icon">🏭</span>
                </div>
                <h2 class="stat-value">${stats.totalSellers}</h2>
                <div class="stat-change positive">+8 this month</div>
            </div>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-24);">
            <div class="card">
                <div class="card__body">
                    <h3>Monthly Revenue Trend</h3>
                    <div class="chart-container" style="position: relative; height: 250px;">
                        <canvas id="revenue-chart"></canvas>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card__body">
                    <h3>User Distribution</h3>
                    <div class="chart-container" style="position: relative; height: 250px;">
                        <canvas id="users-chart"></canvas>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Product Functions
function loadProducts() {
    const content = document.getElementById('product-content');
    const actions = document.getElementById('product-actions');
    
    if (currentUser.role === 'buyer') {
        actions.innerHTML = `
            <div class="filters">
                <div class="filter-group">
                    <label>Category</label>
                    <select class="form-control" onchange="filterProducts(this.value)">
                        <option value="">All Categories</option>
                        <option value="Construction Materials">Construction Materials</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Chemicals">Chemicals</option>
                    </select>
                </div>
                <div class="filter-group">
                    <label>Sort By</label>
                    <select class="form-control" onchange="sortProducts(this.value)">
                        <option value="name">Name</option>
                        <option value="price">Price</option>
                        <option value="rating">Rating</option>
                    </select>
                </div>
            </div>
        `;
        content.innerHTML = getBuyerProducts();
    } else if (currentUser.role === 'seller') {
        actions.innerHTML = `<button class="btn btn--primary" onclick="openAddProductModal()">Add Product</button>`;
        content.innerHTML = getSellerProducts();
    }
}

function getBuyerProducts() {
    return `
        <div class="product-grid">
            ${appData.products.map(product => `
                <div class="product-card" onclick="showProductDetails(${product.id})">
                    <div class="product-image">${product.image}</div>
                    <div class="product-info">
                        <h4 class="product-name">${product.name}</h4>
                        <div class="product-category">${product.category}</div>
                        <div class="product-sellers">
                            ${product.sellers.map(seller => `
                                <div class="seller-item">
                                    <div class="seller-info">
                                        <h5>${seller.sellerName}</h5>
                                        <div class="seller-rating">⭐ ${seller.rating} | Stock: ${seller.stock}</div>
                                    </div>
                                    <div class="seller-price">₹${seller.price.toLocaleString()}</div>
                                </div>
                            `).join('')}
                        </div>
                        <button class="btn btn--primary btn--full-width" onclick="event.stopPropagation(); addToCart(${product.id})">
                            Add to Cart
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function getSellerProducts() {
    // Filter products for current seller
    const sellerProducts = appData.products.filter(product => 
        product.sellers.some(seller => seller.sellerId === currentUser.id)
    );

    if (sellerProducts.length === 0) {
        return `
            <div class="empty-state">
                <h3>No Products Yet</h3>
                <p>Start by adding your first product to the marketplace.</p>
                <button class="btn btn--primary" onclick="openAddProductModal()">Add Product</button>
            </div>
        `;
    }

    return `
        <div class="data-table">
            <table>
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Rating</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${sellerProducts.map(product => {
                        const sellerInfo = product.sellers.find(s => s.sellerId === currentUser.id);
                        return `
                            <tr>
                                <td>
                                    <div style="display: flex; align-items: center; gap: var(--space-12);">
                                        <span style="font-size: var(--font-size-xl);">${product.image}</span>
                                        ${product.name}
                                    </div>
                                </td>
                                <td>${product.category}</td>
                                <td>₹${sellerInfo.price.toLocaleString()}</td>
                                <td>${sellerInfo.stock}</td>
                                <td>⭐ ${sellerInfo.rating}</td>
                                <td>
                                    <div class="action-buttons">
                                        <button class="btn btn--sm btn--outline">Edit</button>
                                        <button class="btn btn--sm btn--secondary">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// Cart Functions
function loadCart() {
    const content = document.getElementById('cart-content');
    
    if (shoppingCart.length === 0) {
        content.innerHTML = `
            <div class="cart-empty">
                <p>Your cart is empty</p>
                <button class="btn btn--primary" onclick="showView('products')">Browse Products</button>
            </div>
        `;
        return;
    }

    const subtotal = shoppingCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const commissionAmount = Math.round(subtotal * 0.1);
    
    content.innerHTML = `
        <div class="cart-items">
            ${shoppingCart.map(item => `
                <div class="cart-item">
                    <span style="font-size: var(--font-size-4xl);">${item.image}</span>
                    <div class="cart-item-info">
                        <h4>${item.productName}</h4>
                        <p>${item.sellerName}</p>
                        <div class="seller-price">₹${item.price.toLocaleString()} each</div>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="updateQuantity(${item.productId}, ${item.sellerId}, ${item.quantity - 1})">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.productId}, ${item.sellerId}, ${item.quantity + 1})">+</button>
                        </div>
                        <button class="btn btn--sm btn--secondary" onclick="removeFromCart(${item.productId}, ${item.sellerId})">Remove</button>
                    </div>
                </div>
            `).join('')}
        </div>
        <div class="cart-summary">
            <div class="cart-total">
                <span>Total: ₹${subtotal.toLocaleString()}</span>
            </div>
            <div class="commission-info">
                <div class="commission-breakdown">
                    <span>Subtotal:</span>
                    <span>₹${subtotal.toLocaleString()}</span>
                </div>
                <div class="commission-breakdown">
                    <span>Platform Commission (deducted from seller):</span>
                    <span>₹${commissionAmount.toLocaleString()}</span>
                </div>
                <div class="commission-breakdown">
                    <span>Seller receives:</span>
                    <span>₹${(subtotal - commissionAmount).toLocaleString()}</span>
                </div>
                <div class="commission-breakdown" style="font-weight: bold; border-top: 1px solid var(--color-border); padding-top: var(--space-8);">
                    <span>Your Total (as buyer):</span>
                    <span>₹${subtotal.toLocaleString()}</span>
                </div>
            </div>
            <button class="btn btn--primary btn--full-width" onclick="checkout()">Proceed to Checkout</button>
        </div>
    `;
}

function addToCart(productId, sellerId = null) {
    const product = appData.products.find(p => p.id === productId);
    if (!product) return;

    // If no seller specified, use the first one (or show selector)
    const seller = sellerId ? 
        product.sellers.find(s => s.sellerId === sellerId) : 
        product.sellers[0];

    const cartItem = {
        productId: product.id,
        sellerId: seller.sellerId,
        productName: product.name,
        sellerName: seller.sellerName,
        price: seller.price,
        quantity: 1,
        image: product.image
    };

    // Check if item already exists in cart
    const existingItem = shoppingCart.find(item => 
        item.productId === productId && item.sellerId === seller.sellerId
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        shoppingCart.push(cartItem);
    }

    showMessage('Product added to cart!', 'success');
    
    // Update cart view if currently active
    if (currentView === 'cart') {
        loadCart();
    }
}

function removeFromCart(productId, sellerId) {
    shoppingCart = shoppingCart.filter(item => 
        !(item.productId === productId && item.sellerId === sellerId)
    );
    loadCart();
}

function updateQuantity(productId, sellerId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId, sellerId);
        return;
    }

    const item = shoppingCart.find(item => 
        item.productId === productId && item.sellerId === sellerId
    );
    
    if (item) {
        item.quantity = newQuantity;
        loadCart();
    }
}

function checkout() {
    showLoading();
    
    setTimeout(() => {
        hideLoading();
        
        // Create order
        const orderId = 'ORD' + Date.now();
        const total = shoppingCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        // Clear cart
        shoppingCart = [];
        
        showMessage(`Order ${orderId} placed successfully! Total: ₹${total.toLocaleString()}`, 'success');
        showView('orders');
    }, 1500);
}

// Chat Functions
function loadChat() {
    const chatList = document.getElementById('chat-list');
    const chatMessages = document.getElementById('chat-messages');
    
    if (currentUser.role === 'admin') {
        loadAdminChat();
        return;
    }

    const userChats = appData.chatMessages.filter(chat => {
        if (currentUser.role === 'buyer') {
            return chat.buyerId === currentUser.id;
        } else {
            return chat.sellerId === currentUser.id;
        }
    });

    if (userChats.length === 0) {
        chatList.innerHTML = `
            <div class="empty-state">
                <p>No conversations yet</p>
            </div>
        `;
        return;
    }

    chatList.innerHTML = userChats.map(chat => `
        <div class="chat-item" onclick="openChat(${chat.id})">
            <h5>${currentUser.role === 'buyer' ? chat.sellerName : chat.buyerName}</h5>
            <p>${chat.messages[chat.messages.length - 1].message.substring(0, 50)}...</p>
        </div>
    `).join('');

    // Auto-open first chat
    if (userChats.length > 0) {
        openChat(userChats[0].id);
    }
}

function loadAdminChat() {
    const chatList = document.getElementById('chat-list');
    
    chatList.innerHTML = appData.chatMessages.map(chat => `
        <div class="chat-item" onclick="openChat(${chat.id})">
            <h5>${chat.buyerName} ↔ ${chat.sellerName}</h5>
            <p>Last message: ${chat.messages[chat.messages.length - 1].timestamp}</p>
        </div>
    `).join('');

    if (appData.chatMessages.length > 0) {
        openChat(appData.chatMessages[0].id);
    }
}

function openChat(chatId) {
    const chat = appData.chatMessages.find(c => c.id === chatId);
    if (!chat) return;

    const chatMessages = document.getElementById('chat-messages');
    
    // Update active chat in sidebar
    document.querySelectorAll('.chat-item').forEach(item => item.classList.remove('active'));
    event.target.closest('.chat-item').classList.add('active');

    chatMessages.innerHTML = `
        <div class="chat-header" style="padding: var(--space-16); border-bottom: 1px solid var(--color-border);">
            <h4>${currentUser.role === 'buyer' ? chat.sellerName : chat.buyerName}</h4>
        </div>
        <div style="flex: 1; padding: var(--space-16); overflow-y: auto;">
            ${chat.messages.map(msg => `
                <div class="message ${msg.sender}">
                    <div class="message-bubble">${msg.message}</div>
                    <div class="message-time">${msg.timestamp}</div>
                </div>
            `).join('')}
        </div>
    `;
}

function sendMessage() {
    const input = document.getElementById('message-input');
    const message = input.value.trim();
    
    if (!message) return;

    // Add message to UI (simulate real-time)
    const chatMessages = document.getElementById('chat-messages');
    const messageContainer = chatMessages.querySelector('div:last-child');
    
    if (messageContainer) {
        const currentTime = new Date().toLocaleString();
        messageContainer.innerHTML += `
            <div class="message ${currentUser.role === 'buyer' ? 'buyer' : 'seller'}">
                <div class="message-bubble">${message}</div>
                <div class="message-time">${currentTime}</div>
            </div>
        `;
        messageContainer.scrollTop = messageContainer.scrollHeight;
    }

    input.value = '';
}

// Orders Functions
function loadOrders() {
    const content = document.getElementById('orders-content');
    
    if (currentUser.role === 'admin') {
        loadAllTransactions();
    } else {
        loadUserOrders();
    }
}

function loadUserOrders() {
    const content = document.getElementById('orders-content');
    const userTransactions = appData.transactions.filter(txn => {
        if (currentUser.role === 'buyer') {
            return txn.buyerId === currentUser.id;
        } else {
            return txn.sellerId === currentUser.id;
        }
    });

    content.innerHTML = `
        <div class="data-table">
            <table>
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Date</th>
                        <th>Product</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${userTransactions.map(txn => {
                        const product = appData.products.find(p => p.id === txn.productId);
                        return `
                            <tr>
                                <td>${txn.id}</td>
                                <td>${txn.date}</td>
                                <td>${product?.name || 'Unknown Product'}</td>
                                <td>₹${txn.amount.toLocaleString()}</td>
                                <td><span class="status status--${txn.status === 'Completed' ? 'success' : 'warning'}">${txn.status}</span></td>
                                <td>
                                    <button class="btn btn--sm btn--outline">View Details</button>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function loadAllTransactions() {
    const content = document.getElementById('orders-content');
    
    content.innerHTML = `
        <div class="data-table">
            <table>
                <thead>
                    <tr>
                        <th>Transaction ID</th>
                        <th>Date</th>
                        <th>Buyer</th>
                        <th>Seller</th>
                        <th>Amount</th>
                        <th>Commission</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${appData.transactions.map(txn => {
                        const buyer = appData.buyers.find(b => b.id === txn.buyerId);
                        const seller = appData.sellers.find(s => s.id === txn.sellerId);
                        return `
                            <tr>
                                <td>${txn.id}</td>
                                <td>${txn.date}</td>
                                <td>${buyer?.name || 'Unknown'}</td>
                                <td>${seller?.name || 'Unknown'}</td>
                                <td>₹${txn.amount.toLocaleString()}</td>
                                <td>₹${txn.commission.toLocaleString()}</td>
                                <td><span class="status status--${txn.status === 'Completed' ? 'success' : 'warning'}">${txn.status}</span></td>
                                <td>
                                    <div class="action-buttons">
                                        ${txn.status === 'Pending Approval' ? 
                                            `<button class="btn btn--sm btn--primary" onclick="approveTransaction('${txn.id}')">Approve</button>` : 
                                            `<button class="btn btn--sm btn--outline">View</button>`
                                        }
                                    </div>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// Analytics Functions
function loadAnalytics() {
    const content = document.getElementById('analytics-content');
    
    if (currentUser.role === 'seller') {
        loadSellerAnalytics();
    } else if (currentUser.role === 'admin') {
        loadAdminAnalytics();
    }
}

function loadSellerAnalytics() {
    const content = document.getElementById('analytics-content');
    const seller = appData.sellers[0];
    
    content.innerHTML = `
        <div class="dashboard-grid" style="margin-bottom: var(--space-24);">
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Monthly Sales</h4>
                    <span class="stat-icon">📈</span>
                </div>
                <h2 class="stat-value">₹45,000</h2>
                <div class="stat-change positive">+15% from last month</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Orders This Month</h4>
                    <span class="stat-icon">📦</span>
                </div>
                <h2 class="stat-value">28</h2>
                <div class="stat-change positive">+12% growth</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Average Order Value</h4>
                    <span class="stat-icon">💰</span>
                </div>
                <h2 class="stat-value">₹1,607</h2>
                <div class="stat-change positive">+5% improvement</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Customer Rating</h4>
                    <span class="stat-icon">⭐</span>
                </div>
                <h2 class="stat-value">4.8</h2>
                <div class="stat-change">Excellent rating</div>
            </div>
        </div>
        <div class="card">
            <div class="card__body">
                <h3>Sales Performance</h3>
                <div class="chart-container" style="position: relative; height: 400px;">
                    <canvas id="seller-performance-chart"></canvas>
                </div>
            </div>
        </div>
    `;
    
    // Create chart after content is loaded
    setTimeout(() => createSellerPerformanceChart(), 100);
}

function loadAdminAnalytics() {
    const content = document.getElementById('analytics-content');
    
    content.innerHTML = `
        <div class="dashboard-grid" style="margin-bottom: var(--space-24);">
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Total Transactions</h4>
                    <span class="stat-icon">💳</span>
                </div>
                <h2 class="stat-value">${appData.platformStats.totalTransactions}</h2>
                <div class="stat-change positive">+${appData.platformStats.monthlyGrowth}% growth</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Platform Commission</h4>
                    <span class="stat-icon">💰</span>
                </div>
                <h2 class="stat-value">10%</h2>
                <div class="stat-change">Standard rate</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Active Users</h4>
                    <span class="stat-icon">👥</span>
                </div>
                <h2 class="stat-value">${appData.platformStats.totalBuyers + appData.platformStats.totalSellers}</h2>
                <div class="stat-change positive">Growing steadily</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <h4 class="stat-title">Monthly Revenue</h4>
                    <span class="stat-icon">📊</span>
                </div>
                <h2 class="stat-value">₹${Math.round(appData.platformStats.totalRevenue/12).toLocaleString()}</h2>
                <div class="stat-change positive">Average per month</div>
            </div>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-24);">
            <div class="card">
                <div class="card__body">
                    <h3>Revenue Trend</h3>
                    <div class="chart-container" style="position: relative; height: 300px;">
                        <canvas id="admin-revenue-chart"></canvas>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card__body">
                    <h3>Top Categories</h3>
                    <div class="chart-container" style="position: relative; height: 300px;">
                        <canvas id="admin-categories-chart"></canvas>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Create charts after content is loaded
    setTimeout(() => {
        createAdminRevenueChart();
        createAdminCategoriesChart();
    }, 100);
}

// Users Management (Admin only)
function loadUsers() {
    const content = document.getElementById('users-content');
    
    content.innerHTML = `
        <div style="margin-bottom: var(--space-24);">
            <h3>Buyers Management</h3>
            <div class="data-table">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Subscription Status</th>
                            <th>Total Orders</th>
                            <th>Total Spent</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${appData.buyers.map(buyer => `
                            <tr>
                                <td>${buyer.name}</td>
                                <td>${buyer.email}</td>
                                <td><span class="status status--success">${buyer.subscriptionStatus}</span></td>
                                <td>${buyer.totalOrders}</td>
                                <td>₹${buyer.totalSpent.toLocaleString()}</td>
                                <td>
                                    <div class="action-buttons">
                                        <button class="btn btn--sm btn--outline">View</button>
                                        <button class="btn btn--sm btn--secondary">Suspend</button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
        
        <div>
            <h3>Sellers Management</h3>
            <div class="data-table">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Status</th>
                            <th>KYC Status</th>
                            <th>Total Sales</th>
                            <th>Pending Payouts</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${appData.sellers.map(seller => `
                            <tr>
                                <td>${seller.name}</td>
                                <td>${seller.email}</td>
                                <td><span class="status status--success">${seller.status}</span></td>
                                <td><span class="status status--success">${seller.kycStatus}</span></td>
                                <td>₹${seller.totalSales.toLocaleString()}</td>
                                <td>₹${seller.pendingPayouts.toLocaleString()}</td>
                                <td>
                                    <div class="action-buttons">
                                        <button class="btn btn--sm btn--outline">View</button>
                                        <button class="btn btn--sm btn--primary" onclick="approvePayout(${seller.id})">Approve Payout</button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// Settings Functions
function loadSettings() {
    const content = document.getElementById('settings-content');
    
    content.innerHTML = `
        <div class="card">
            <div class="card__body">
                <h3>Platform Settings</h3>
                <form class="settings-form">
                    <div class="form-group">
                        <label class="form-label">Global Commission Rate (%)</label>
                        <input type="number" class="form-control" value="10" min="0" max="50">
                        <small>Commission rate applied to all transactions</small>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Minimum Order Value (₹)</label>
                        <input type="number" class="form-control" value="1000" min="0">
                        <small>Minimum order value for buyers</small>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Auto-approve Payouts</label>
                        <select class="form-control">
                            <option value="false">Manual Approval Required</option>
                            <option value="true">Auto-approve under ₹50,000</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Platform Status</label>
                        <select class="form-control">
                            <option value="active">Active</option>
                            <option value="maintenance">Maintenance Mode</option>
                        </select>
                    </div>
                    
                    <button type="submit" class="btn btn--primary">Save Settings</button>
                </form>
            </div>
        </div>
        
        <div class="card" style="margin-top: var(--space-24);">
            <div class="card__body">
                <h3>System Statistics</h3>
                <div class="dashboard-grid">
                    <div class="stat-card">
                        <div class="stat-header">
                            <h4 class="stat-title">Server Uptime</h4>
                            <span class="stat-icon">🟢</span>
                        </div>
                        <h2 class="stat-value">99.9%</h2>
                        <div class="stat-change positive">Excellent performance</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-header">
                            <h4 class="stat-title">Database Size</h4>
                            <span class="stat-icon">💾</span>
                        </div>
                        <h2 class="stat-value">2.4 GB</h2>
                        <div class="stat-change">Within limits</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-header">
                            <h4 class="stat-title">API Calls Today</h4>
                            <span class="stat-icon">📡</span>
                        </div>
                        <h2 class="stat-value">45,230</h2>
                        <div class="stat-change positive">High activity</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-header">
                            <h4 class="stat-title">Error Rate</h4>
                            <span class="stat-icon">⚠️</span>
                        </div>
                        <h2 class="stat-value">0.02%</h2>
                        <div class="stat-change positive">Very low</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Chart Creation Functions
function createSellerPerformanceChart() {
    const ctx = document.getElementById('seller-performance-chart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Monthly Sales',
                data: [25000, 32000, 28000, 45000, 38000, 45000],
                borderColor: '#1FB8CD',
                backgroundColor: 'rgba(31, 184, 205, 0.1)',
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '₹' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
}

function createAdminRevenueChart() {
    const ctx = document.getElementById('admin-revenue-chart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Monthly Revenue',
                data: [180000, 220000, 195000, 285000, 265000, 315000],
                backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '₹' + (value/1000) + 'K';
                        }
                    }
                }
            }
        }
    });
}

function createAdminCategoriesChart() {
    const ctx = document.getElementById('admin-categories-chart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Construction Materials', 'Electronics', 'Chemicals', 'Others'],
            datasets: [{
                data: [45, 25, 20, 10],
                backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Modal Functions
function openAddProductModal() {
    document.getElementById('add-product-modal').classList.remove('hidden');
}

function showProductDetails(productId) {
    const product = appData.products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('product-modal');
    const title = document.getElementById('product-modal-title');
    const body = document.getElementById('product-modal-body');

    title.textContent = product.name;
    body.innerHTML = `
        <div style="display: grid; grid-template-columns: 200px 1fr; gap: var(--space-24);">
            <div class="product-image" style="height: 200px;">${product.image}</div>
            <div>
                <h4>${product.name}</h4>
                <p class="product-category">${product.category}</p>
                <p>${product.description}</p>
                
                <h5>Available Sellers:</h5>
                <div class="product-sellers">
                    ${product.sellers.map(seller => `
                        <div class="seller-item" style="margin-bottom: var(--space-12);">
                            <div class="seller-info">
                                <h5>${seller.sellerName}</h5>
                                <div class="seller-rating">⭐ ${seller.rating} | Stock: ${seller.stock}</div>
                            </div>
                            <div>
                                <div class="seller-price">₹${seller.price.toLocaleString()}</div>
                                <button class="btn btn--sm btn--primary" onclick="addToCart(${product.id}, ${seller.sellerId}); closeModal();">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;

    modal.classList.remove('hidden');
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.add('hidden');
    });
    isAuthModalOpen = false;
}

function handleAddProduct(e) {
    e.preventDefault();
    showLoading();
    
    setTimeout(() => {
        hideLoading();
        closeModal();
        showMessage('Product added successfully!', 'success');
        loadProducts(); // Refresh products view
    }, 1000);
}

// Admin Functions
function approveTransaction(transactionId) {
    showLoading();
    
    setTimeout(() => {
        hideLoading();
        
        // Update transaction status
        const transaction = appData.transactions.find(t => t.id === transactionId);
        if (transaction) {
            transaction.status = 'Completed';
        }
        
        showMessage('Transaction approved successfully!', 'success');
        loadOrders(); // Refresh orders view
    }, 1000);
}

function approvePayout(sellerId) {
    showLoading();
    
    setTimeout(() => {
        hideLoading();
        
        // Reset pending payouts for seller
        const seller = appData.sellers.find(s => s.id === sellerId);
        if (seller) {
            seller.pendingPayouts = 0;
        }
        
        showMessage('Payout approved and processed!', 'success');
        loadUsers(); // Refresh users view
    }, 1000);
}

// Utility Functions
function showLandingPage() {
    hideElement('app');
    showElement('landing-page');
}

function showElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.remove('hidden');
        element.classList.add('active');
    }
}

function hideElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.add('hidden');
        element.classList.remove('active');
    }
}

function showLoading() {
    document.getElementById('loading-overlay').classList.remove('hidden');
}

function hideLoading() {
    document.getElementById('loading-overlay').classList.add('hidden');
}

function showMessage(message, type = 'success') {
    const container = document.getElementById('message-container');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    container.appendChild(messageDiv);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.parentNode.removeChild(messageDiv);
        }
    }, 3000);
}

function logout() {
    currentUser = null;
    shoppingCart = [];
    hideElement('app');
    showElement('landing-page');
    showMessage('Logged out successfully!', 'success');
}

// Search and Filter Functions (for future enhancement)
function filterProducts(category) {
    // Implementation for filtering products by category
    console.log('Filtering by category:', category);
}

function sortProducts(criteria) {
    // Implementation for sorting products
    console.log('Sorting by:', criteria);
}