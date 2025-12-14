// ===================================
// PRODUCTS MODULE - Product Management
// ===================================

const ProductService = {
    // Apply filters to products
    filterProducts(products, filters) {
        let filtered = [...products];

        // Filter by type
        if (filters.type) {
            filtered = filtered.filter(p => p.type === filters.type);
        }

        // Filter by category
        if (filters.category && filters.category.length > 0) {
            filtered = filtered.filter(p => filters.category.includes(p.category));
        }

        // Filter by brand
        if (filters.brand && filters.brand.length > 0) {
            filtered = filtered.filter(p => filters.brand.includes(p.brand));
        }

        // Filter by condition
        if (filters.condition && filters.condition.length > 0) {
            filtered = filtered.filter(p => filters.condition.includes(p.condition));
        }

        // Filter by price range
        if (filters.minPrice !== undefined && filters.minPrice !== '') {
            filtered = filtered.filter(p => p.price >= Number(filters.minPrice));
        }
        if (filters.maxPrice !== undefined && filters.maxPrice !== '') {
            filtered = filtered.filter(p => p.price <= Number(filters.maxPrice));
        }

        // Filter by search query
        if (filters.search) {
            const query = filters.search.toLowerCase();
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.brand.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query)
            );
        }

        return filtered;
    },

    // Sort products
    sortProducts(products, sortBy) {
        const sorted = [...products];

        switch (sortBy) {
            case 'price-low':
                return sorted.sort((a, b) => a.price - b.price);
            case 'price-high':
                return sorted.sort((a, b) => b.price - a.price);
            case 'newest':
                return sorted.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
            case 'rating':
                return sorted.sort((a, b) => b.rating - a.rating);
            case 'name':
                return sorted.sort((a, b) => a.name.localeCompare(b.name));
            default:
                return sorted;
        }
    },

    // Get unique brands for a product type
    getBrandsByType(type) {
        const products = type ?
            DataService.getProductsByType(type) :
            DataService.getAllProducts();
        const brands = [...new Set(products.map(p => p.brand))];
        return brands.sort();
    },

    // Create product card HTML
    createProductCard(product) {
        return `
      <div class="product-card" onclick="App.navigateTo('product', '${product.id}')">
        <div class="product-card-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <div class="product-badge ${product.condition}">${product.condition}</div>
        </div>
        <div class="product-card-content">
          <span class="product-category">${this.getCategoryName(product)}</span>
          <h3 class="product-title">${product.name}</h3>
          <div class="product-specs">
            ${this.renderProductSpecs(product)}
          </div>
          <div class="product-price-row">
            <div class="product-price">₹${product.price.toLocaleString('en-IN')}</div>
            <div class="product-actions">
              <button class="btn-icon btn-ghost" onclick="event.stopPropagation(); ProductService.toggleFavorite('${product.id}')" title="Add to wishlist">
                ❤️
              </button>
              <button class="btn-icon btn-primary" onclick="event.stopPropagation(); ProductService.quickAddToCart('${product.id}')" title="Add to cart">
                🛒
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    },

    // Render product specifications
    renderProductSpecs(product) {
        const specs = product.specs;
        if (product.type === 'laptop') {
            return `
        <span class="product-spec">💻 ${specs.processor}</span>
        <span class="product-spec">🎮 ${specs.ram}</span>
        <span class="product-spec">💾 ${specs.storage}</span>
      `;
        } else if (product.type === 'mobile') {
            return `
        <span class="product-spec">📱 ${specs.display}</span>
        <span class="product-spec">📷 ${specs.camera}</span>
        <span class="product-spec">🔋 ${specs.battery}</span>
      `;
        }
        return '';
    },

    // Get category display name
    getCategoryName(product) {
        if (product.type === 'laptop') {
            return window.laptopCategories[product.category] || product.category;
        } else if (product.type === 'mobile') {
            return window.mobileCategories[product.category] || product.category;
        }
        return product.category;
    },

    // Quick add to cart with notification
    quickAddToCart(productId) {
        const result = CartService.addToCart(productId);
        if (result.success) {
            this.showNotification('Added to cart!', 'success');
        } else {
            this.showNotification(result.message, 'error');
        }
    },

    // Toggle favorite (placeholder)
    toggleFavorite(productId) {
        this.showNotification('Wishlist feature coming soon!', 'info');
    },

    // Show notification
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `alert alert-${type}`;
        notification.style.position = 'fixed';
        notification.style.top = '100px';
        notification.style.right = '20px';
        notification.style.zIndex = '1000';
        notification.style.minWidth = '250px';
        notification.style.animation = 'slideDown 0.3s ease-out';
        notification.textContent = message;

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideUp 0.3s ease-out';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
};

// Export
window.ProductService = ProductService;
