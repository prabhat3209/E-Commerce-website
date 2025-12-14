// ===================================
// MAIN APP - Single Page Application Router
// ===================================

const App = {
    currentPage: 'home',
    currentFilters: {},
    currentSort: 'newest',

    // Initialize application
    init() {
        console.log('🚀 Initializing E-Commerce App...');

        // Initialize data
        initializeData();

        // Initialize auth
        AuthService.init();

        // Update UI based on auth state
        this.updateAuthUI();

        // Update cart badge
        CartService.updateCartBadge();

        // Set up event listeners
        this.setupEventListeners();

        // Load home page
        this.navigateTo('home');

        console.log('✅ App initialized successfully');
    },

    // Setup global event listeners
    setupEventListeners() {
        // Search input
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });
        }

        // Theme toggle (if implemented)
        window.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'd') {
                e.preventDefault();
                this.toggleTheme();
            }
        });
    },

    // Navigation system
    navigateTo(page, param = null) {
        this.currentPage = page;
        const mainContent = document.getElementById('mainContent');

        switch (page) {
            case 'home':
                mainContent.innerHTML = this.renderHomePage();
                break;
            case 'laptops':
                this.currentFilters = { type: 'laptop' };
                mainContent.innerHTML = this.renderProductsPage('laptop');
                this.attachProductPageListeners();
                break;
            case 'mobiles':
                this.currentFilters = { type: 'mobile' };
                mainContent.innerHTML = this.renderProductsPage('mobile');
                this.attachProductPageListeners();
                break;
            case 'product':
                mainContent.innerHTML = this.renderProductDetail(param);
                break;
            case 'cart':
                mainContent.innerHTML = this.renderCartPage();
                this.attachCartListeners();
                break;
            case 'sell':
                if (!AuthService.isAuthenticated()) {
                    this.showLoginModal();
                    return;
                }
                mainContent.innerHTML = this.renderSellPage();
                this.attachSellFormListeners();
                break;
            case 'profile':
                if (!AuthService.isAuthenticated()) {
                    this.showLoginModal();
                    return;
                }
                mainContent.innerHTML = this.renderProfilePage();
                break;
            default:
                mainContent.innerHTML = '<h1>404 - Page Not Found</h1>';
        }

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    // Render home page
    renderHomePage() {
        const allProducts = DataService.getAllProducts();
        const laptops = allProducts.filter(p => p.type === 'laptop');
        const mobiles = allProducts.filter(p => p.type === 'mobile');

        return `
      <!-- Hero Section -->
      <section class="hero">
        <div class="container">
          <div class="hero-content">
            <h1 class="hero-title">Buy & Sell Premium Tech</h1>
            <p class="hero-subtitle">Find the best deals on laptops and mobiles. List your devices for sale in minutes.</p>
            <div class="hero-actions">
              <button class="btn btn-secondary btn-lg" onclick="App.navigateTo('laptops')">🛒 Shop Laptops</button>
              <button class="btn btn-secondary btn-lg" onclick="App.navigateTo('mobiles')">📱 Shop Mobiles</button>
              <button class="btn btn-outline btn-lg" onclick="App.navigateTo('sell')" style="color: white; border-color: white;">💰 Sell Your Device</button>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Categories Section -->
      <section class="categories-section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Shop by Category</h2>
            <p class="section-subtitle">Explore our wide range of laptops and mobile phones</p>
          </div>
          <div class="categories-grid">
            <div class="category-card laptops" onclick="App.navigateTo('laptops')">
              <div class="category-icon">💻</div>
              <h3 class="category-title">Laptops</h3>
              <p class="category-description">Gaming, Business, Ultrabooks & More</p>
              <span class="category-count">${laptops.length} Products</span>
            </div>
            <div class="category-card mobiles" onclick="App.navigateTo('mobiles')">
              <div class="category-icon">📱</div>
              <h3 class="category-title">Mobiles</h3>
              <p class="category-description">Flagship, Mid-Range, Budget & More</p>
              <span class="category-count">${mobiles.length} Products</span>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Featured Products -->
      <section class="featured-section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Featured Products</h2>
            <p class="section-subtitle">Check out our top picks</p>
          </div>
          <div class="products-grid">
            ${allProducts.slice(0, 6).map(p => ProductService.createProductCard(p)).join('')}
          </div>
        </div>
      </section>
    `;
    },

    // Render products listing page
    renderProductsPage(type) {
        const categories = type === 'laptop' ? laptopCategories : mobileCategories;
        const brands = ProductService.getBrandsByType(type);

        return `
      <div class="products-page">
        <div class="container">
          <h1>${type === 'laptop' ? 'Laptops' : 'Mobiles'}</h1>
          
          <div class="products-layout">
            <!-- Filters Sidebar -->
            <aside class="filters-sidebar">
              <div class="filters-header">
                <h3 class="filters-title">Filters</h3>
                <button class="filters-clear" onclick="App.clearFilters()">Clear All</button>
              </div>
              
              <!-- Category Filter -->
              <div class="filter-group">
                <h4 class="filter-group-title">Category</h4>
                <div class="filter-options" id="categoryFilters">
                  ${Object.entries(categories).map(([key, label]) => `
                    <div class="filter-option">
                      <input type="checkbox" id="cat_${key}" value="${key}" onchange="App.applyFilters()">
                      <label for="cat_${key}">${label}</label>
                    </div>
                  `).join('')}
                </div>
              </div>
              
              <!-- Brand Filter -->
              <div class="filter-group">
                <h4 class="filter-group-title">Brand</h4>
                <div class="filter-options" id="brandFilters">
                  ${brands.map(brand => `
                    <div class="filter-option">
                      <input type="checkbox" id="brand_${brand}" value="${brand}" onchange="App.applyFilters()">
                      <label for="brand_${brand}">${brand}</label>
                    </div>
                  `).join('')}
                </div>
              </div>
              
              <!-- Condition Filter -->
              <div class="filter-group">
                <h4 class="filter-group-title">Condition</h4>
                <div class="filter-options">
                  <div class="filter-option">
                    <input type="checkbox" id="cond_new" value="new" onchange="App.applyFilters()">
                    <label for="cond_new">New</label>
                  </div>
                  <div class="filter-option">
                    <input type="checkbox" id="cond_used" value="used" onchange="App.applyFilters()">
                    <label for="cond_used">Used</label>
                  </div>
                </div>
              </div>
              
              <!-- Price Range -->
              <div class="filter-group">
                <h4 class="filter-group-title">Price Range</h4>
                <div class="price-range-inputs">
                  <input type="number" class="form-input" id="minPrice" placeholder="Min" onchange="App.applyFilters()">
                  <span>-</span>
                  <input type="number" class="form-input" id="maxPrice" placeholder="Max" onchange="App.applyFilters()">
                </div>
              </div>
            </aside>
            
            <!-- Products Content -->
            <div class="products-content">
              <div class="products-header">
                <div class="products-count" id="productCount">Loading...</div>
                <div class="products-sort">
                  <label class="products-sort-label">Sort by:</label>
                  <select class="form-select" id="sortSelect" onchange="App.applySort(this.value)">
                    <option value="newest">Newest First</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="name">Name A-Z</option>
                  </select>
                </div>
              </div>
              
              <div class="products-grid" id="productsGrid">
                <!-- Products will be rendered here -->
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    },

    // Attach product page event listeners
    attachProductPageListeners() {
        this.applyFilters();
    },

    // Apply filters
    applyFilters() {
        const type = this.currentFilters.type;

        // Collect selected categories
        const categoryCheckboxes = document.querySelectorAll('#categoryFilters input:checked');
        const categories = Array.from(categoryCheckboxes).map(cb => cb.value);

        // Collect selected brands
        const brandCheckboxes = document.querySelectorAll('#brandFilters input:checked');
        const brands = Array.from(brandCheckboxes).map(cb => cb.value);

        // Collect selected conditions
        const conditionCheckboxes = document.querySelectorAll('input[id^="cond_"]:checked');
        const conditions = Array.from(conditionCheckboxes).map(cb => cb.value);

        // Get price range
        const minPrice = document.getElementById('minPrice')?.value || '';
        const maxPrice = document.getElementById('maxPrice')?.value || '';

        // Build filters object
        this.currentFilters = {
            type,
            category: categories,
            brand: brands,
            condition: conditions,
            minPrice,
            maxPrice
        };

        this.renderFilteredProducts();
    },

    // Clear all filters
    clearFilters() {
        // Uncheck all checkboxes
        document.querySelectorAll('.filter-options input[type="checkbox"]').forEach(cb => cb.checked = false);

        // Clear price inputs
        const minPrice = document.getElementById('minPrice');
        const maxPrice = document.getElementById('maxPrice');
        if (minPrice) minPrice.value = '';
        if (maxPrice) maxPrice.value = '';

        // Reapply filters (which will show all products)
        this.applyFilters();
    },

    // Apply sort
    applySort(sortBy) {
        this.currentSort = sortBy;
        this.renderFilteredProducts();
    },

    // Render filtered and sorted products
    renderFilteredProducts() {
        const allProducts = DataService.getAllProducts();
        let filtered = ProductService.filterProducts(allProducts, this.currentFilters);
        filtered = ProductService.sortProducts(filtered, this.currentSort);

        const grid = document.getElementById('productsGrid');
        const countElement = document.getElementById('productCount');

        if (countElement) {
            countElement.textContent = `${filtered.length} Products`;
        }

        if (filtered.length === 0) {
            grid.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📦</div>
          <h3 class="empty-state-title">No products found</h3>
          <p class="empty-state-description">Try adjusting your filters</p>
        </div>
      `;
        } else {
            grid.innerHTML = filtered.map(p => ProductService.createProductCard(p)).join('');
        }
    },

    // Handle search
    handleSearch(query) {
        if (this.currentPage === 'home') {
            // If on home page, navigate to appropriate products page
            return;
        }

        this.currentFilters.search = query;
        this.renderFilteredProducts();
    },

    // Render product detail page
    renderProductDetail(productId) {
        const product = DataService.getProductById(productId);

        if (!product) {
            return '<div class="container"><h1>Product not found</h1></div>';
        }

        const specs = product.specs;
        const specsList = Object.entries(specs).map(([key, value]) => `
      <li class="spec-item">
        <span class="spec-label">${key.charAt(0).toUpperCase() + key.slice(1)}</span>
        <span class="spec-value">${value}</span>
      </li>
    `).join('');

        return `
      <div class="product-detail">
        <div class="container">
          <div class="product-detail-layout">
            <div class="product-gallery">
              <div class="product-main-image">
                <img src="${product.image}" alt="${product.name}">
              </div>
            </div>
            
            <div class="product-info">
              <span class="badge badge-primary">${ProductService.getCategoryName(product)}</span>
              <h1 class="product-detail-title">${product.name}</h1>
              <div class="product-detail-price">₹${product.price.toLocaleString('en-IN')}</div>
              
              <div class="product-meta">
                <span class="badge badge-${product.condition === 'new' ? 'success' : 'warning'}">${product.condition}</span>
                <span class="badge badge-secondary">${product.brand}</span>
                <span class="badge badge-primary">⭐ ${product.rating}/5</span>
              </div>
              
              <div class="product-description">
                <p>${product.description}</p>
              </div>
              
              <div class="product-specifications">
                <h3 class="spec-title">Specifications</h3>
                <ul class="spec-list">
                  ${specsList}
                </ul>
              </div>
              
              <div class="product-actions-block">
                <button class="btn btn-secondary btn-lg" onclick="App.addToCartAndNavigate('${product.id}')">
                  🛒 Add to Cart
                </button>
                <button class="btn btn-primary btn-lg" onclick="App.buyNow('${product.id}')">
                  ⚡ Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    },

    // Add to cart and navigate
    addToCartAndNavigate(productId) {
        const result = CartService.addToCart(productId);
        if (result.success) {
            ProductService.showNotification('Added to cart!', 'success');
            setTimeout(() => this.navigateTo('cart'), 1000);
        }
    },

    // Buy now (add to cart and go to checkout)
    buyNow(productId) {
        CartService.addToCart(productId);
        this.navigateTo('cart');
    },

    // Render cart page
    renderCartPage() {
        const cartItems = CartService.getCartWithDetails();
        const total = CartService.getCartTotal();

        if (cartItems.length === 0) {
            return `
        <div class="cart-page">
          <div class="container">
            <h1>Shopping Cart</h1>
            <div class="empty-state">
              <div class="empty-state-icon">🛒</div>
              <h3 class="empty-state-title">Your cart is empty</h3>
              <p class="empty-state-description">Add some products to get started</p>
              <button class="btn btn-primary" onclick="App.navigateTo('laptops')">Start Shopping</button>
            </div>
          </div>
        </div>
      `;
        }

        return `
      <div class="cart-page">
        <div class="container">
          <h1>Shopping Cart</h1>
          
          <div class="cart-layout">
            <div class="cart-items">
              ${cartItems.map(item => `
                <div class="cart-item">
                  <div class="cart-item-image">
                    <img src="${item.product.image}" alt="${item.product.name}">
                  </div>
                  <div class="cart-item-details">
                    <h3 class="cart-item-title">${item.product.name}</h3>
                    <div class="cart-item-price">₹${item.product.price.toLocaleString('en-IN')}</div>
                  </div>
                  <div class="cart-item-actions">
                    <button class="btn btn-sm btn-ghost" onclick="App.removeFromCart('${item.productId}')">Remove</button>
                    <div class="quantity-control">
                      <button class="quantity-btn" onclick="App.updateQuantity('${item.productId}', ${item.quantity - 1})">−</button>
                      <span class="quantity-value">${item.quantity}</span>
                      <button class="quantity-btn" onclick="App.updateQuantity('${item.productId}', ${item.quantity + 1})">+</button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
            
            <div class="cart-summary">
              <h3 class="summary-title">Order Summary</h3>
              <div class="summary-row">
                <span>Subtotal</span>
                <span>₹${total.toLocaleString('en-IN')}</span>
              </div>
              <div class="summary-row">
                <span>Shipping</span>
                <span>FREE</span>
              </div>
              <div class="summary-row total">
                <span>Total</span>
                <span>₹${total.toLocaleString('en-IN')}</span>
              </div>
              <button class="btn btn-primary btn-lg w-full" onclick="App.checkout()">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    },

    // Cart action handlers
    attachCartListeners() {
        // Listeners are inline in the HTML
    },

    updateQuantity(productId, newQuantity) {
        CartService.updateQuantity(productId, newQuantity);
        this.navigateTo('cart'); // Refresh cart view
    },

    removeFromCart(productId) {
        CartService.removeFromCart(productId);
        this.navigateTo('cart'); // Refresh cart view
    },

    checkout() {
        if (!AuthService.isAuthenticated()) {
            this.showLoginModal();
            return;
        }

        const result = CartService.checkout();
        if (result.success) {
            ProductService.showNotification('Order placed successfully!', 'success');
            setTimeout(() => this.navigateTo('home'), 2000);
        } else {
            ProductService.showNotification(result.message, 'error');
        }
    },

    // Render sell page
    renderSellPage() {
        return `
      <div class="sell-page">
        <div class="container">
          <div class="sell-form-container">
            <div class="sell-form-header">
              <h1 class="sell-form-title">List Your Product</h1>
              <p class="section-subtitle">Fill in the details to sell your laptop or mobile</p>
            </div>
            
            <form id="sellForm" onsubmit="App.handleSellSubmit(event)">
              <div class="form-group">
                <label class="form-label">Product Type *</label>
                <select class="form-select" id="productType" required onchange="App.updateSellCategories()">
                  <option value="">Select Type</option>
                  <option value="laptop">Laptop</option>
                  <option value="mobile">Mobile</option>
                </select>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Product Name *</label>
                  <input type="text" class="form-input" id="productName" required placeholder="e.g., iPhone 15 Pro">
                </div>
                <div class="form-group">
                  <label class="form-label">Brand *</label>
                  <input type="text" class="form-input" id="productBrand" required placeholder="e.g., Apple">
                </div>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Category *</label>
                  <select class="form-select" id="productCategory" required>
                    <option value="">Select Type First</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Condition *</label>
                  <select class="form-select" id="productCondition" required>
                    <option value="new">New</option>
                    <option value="used">Used</option>
                  </select>
                </div>
              </div>
              
              <div class="form-group">
                <label class="form-label">Price (₹) *</label>
                <input type="number" class="form-input" id="productPrice" required placeholder="e.g., 45000">
              </div>
              
              <div class="form-group">
                <label class="form-label">Image URL *</label>
                <input type="url" class="form-input" id="productImage" required placeholder="https://example.com/image.jpg">
              </div>
              
              <div class="form-group">
                <label class="form-label">Description *</label>
                <textarea class="form-textarea" id="productDescription" required placeholder="Describe your product..."></textarea>
              </div>
              
              <button type="submit" class="btn btn-primary btn-lg w-full">List Product</button>
            </form>
          </div>
        </div>
      </div>
    `;
    },

    attachSellFormListeners() {
        // Form listeners are inline
    },

    updateSellCategories() {
        const type = document.getElementById('productType').value;
        const categorySelect = document.getElementById('productCategory');

        if (!type) {
            categorySelect.innerHTML = '<option value="">Select Type First</option>';
            return;
        }

        const categories = type === 'laptop' ? laptopCategories : mobileCategories;
        categorySelect.innerHTML = Object.entries(categories).map(([key, label]) =>
            `<option value="${key}">${label}</option>`
        ).join('');
    },

    handleSellSubmit(event) {
        event.preventDefault();

        const formData = {
            id: `${document.getElementById('productType').value}_${Date.now()}`,
            type: document.getElementById('productType').value,
            name: document.getElementById('productName').value,
            brand: document.getElementById('productBrand').value,
            category: document.getElementById('productCategory').value,
            condition: document.getElementById('productCondition').value,
            price: Number(document.getElementById('productPrice').value),
            image: document.getElementById('productImage').value,
            description: document.getElementById('productDescription').value,
            specs: {},
            sellerId: AuthService.getCurrentUser().id,
            sellerName: AuthService.getCurrentUser().name,
            rating: 0,
            dateAdded: new Date()
        };

        DataService.addProduct(formData);
        ProductService.showNotification('Product listed successfully!', 'success');

        setTimeout(() => {
            this.navigateTo(formData.type === 'laptop' ? 'laptops' : 'mobiles');
        }, 1500);
    },

    // Render profile page
    renderProfilePage() {
        const user = AuthService.getCurrentUser();
        const orders = DataService.getOrders().filter(o => o.userId === user.id);

        return `
      <div class="container" style="padding: 3rem 0;">
        <h1>My Profile</h1>
        <div class="card">
          <div class="card-body">
            <h3>User Information</h3>
            <p><strong>Name:</strong> ${user.name}</p>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone || 'Not provided'}</p>
          </div>
        </div>
        
        <h2 style="margin-top: 2rem;">My Orders</h2>
        ${orders.length === 0 ?
                '<p>No orders yet</p>' :
                orders.map(order => `
            <div class="card" style="margin-bottom: 1rem;">
              <div class="card-body">
                <p><strong>Order ID:</strong> ${order.id}</p>
                <p><strong>Total:</strong> ₹${order.total.toLocaleString('en-IN')}</p>
                <p><strong>Status:</strong> ${order.status}</p>
              </div>
            </div>
          `).join('')
            }
      </div>
    `;
    },

    // Auth UI updates
    updateAuthUI() {
        const authButton = document.getElementById('authButton');
        if (!authButton) return;

        if (AuthService.isAuthenticated()) {
            const user = AuthService.getCurrentUser();
            authButton.innerHTML = `
        <div class="dropdown">
          <button class="navbar-icon-btn" onclick="App.toggleUserMenu()">👤</button>
          <div class="dropdown-menu hidden" id="userMenu">
            <div style="padding: 0.75rem 1rem; border-bottom: 1px solid var(--color-border);">
              <strong>${user.name}</strong>
            </div>
            <button class="dropdown-item" onclick="App.navigateTo('profile')">My Profile</button>
            <button class="dropdown-item" onclick="App.navigateTo('sell')">Sell Product</button>
            <div class="dropdown-divider"></div>
            <button class="dropdown-item" onclick="App.handleLogout()">Logout</button>
          </div>
        </div>
      `;
        } else {
            authButton.innerHTML = `<button class="btn btn-outline btn-sm" onclick="App.showLoginModal()">Login</button>`;
        }
    },

    toggleUserMenu() {
        const menu = document.getElementById('userMenu');
        if (menu) {
            menu.classList.toggle('hidden');
        }
    },

    handleLogout() {
        AuthService.logout();
        this.updateAuthUI();
        this.navigateTo('home');
        ProductService.showNotification('Logged out successfully', 'success');
    },

    // Show login modal
    showLoginModal() {
        const modal = document.getElementById('authModal');
        if (modal) {
            modal.classList.remove('hidden');
            document.getElementById('authBackdrop').classList.remove('hidden');
        }
    },

    hideLoginModal() {
        const modal = document.getElementById('authModal');
        if (modal) {
            modal.classList.add('hidden');
            document.getElementById('authBackdrop').classList.add('hidden');
        }
    },

    handleLogin(event) {
        event.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        const result = AuthService.login(email, password);
        if (result.success) {
            this.hideLoginModal();
            this.updateAuthUI();
            ProductService.showNotification('Welcome back!', 'success');
        } else {
            ProductService.showNotification(result.message, 'error');
        }
    },

    handleRegister(event) {
        event.preventDefault();
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;

        const result = AuthService.register({ name, email, password });
        if (result.success) {
            this.hideLoginModal();
            this.updateAuthUI();
            ProductService.showNotification('Welcome! Account created successfully', 'success');
        } else {
            ProductService.showNotification(result.message, 'error');
        }
    },

    switchAuthTab(tab) {
        const loginTab = document.getElementById('loginTab');
        const registerTab = document.getElementById('registerTab');
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');

        if (tab === 'login') {
            loginTab.classList.add('active');
            registerTab.classList.remove('active');
            loginForm.classList.remove('hidden');
            registerForm.classList.add('hidden');
        } else {
            registerTab.classList.add('active');
            loginTab.classList.remove('active');
            registerForm.classList.remove('hidden');
            loginForm.classList.add('hidden');
        }
    },

    // Theme toggle
    toggleTheme() {
        const currentTheme = document.body.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// Export for global use
window.App = App;
