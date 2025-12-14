// ===================================
// CART MODULE - Shopping Cart Management
// ===================================

const CartService = {
    // Get cart items
    getCartItems() {
        return DataService.getCart();
    },

    // Add item to cart
    addToCart(productId, quantity = 1) {
        const cart = this.getCartItems();
        const product = DataService.getProductById(productId);

        if (!product) {
            return { success: false, message: 'Product not found' };
        }

        // Check if item already in cart
        const existingItem = cart.find(item => item.productId === productId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                productId,
                quantity,
                addedAt: new Date()
            });
        }

        DataService.setCart(cart);
        this.updateCartBadge();

        return { success: true, message: 'Added to cart' };
    },

    // Remove item from cart
    removeFromCart(productId) {
        const cart = this.getCartItems();
        const filtered = cart.filter(item => item.productId !== productId);
        DataService.setCart(filtered);
        this.updateCartBadge();

        return { success: true };
    },

    // Update item quantity
    updateQuantity(productId, quantity) {
        const cart = this.getCartItems();
        const item = cart.find(item => item.productId === productId);

        if (item) {
            if (quantity <= 0) {
                return this.removeFromCart(productId);
            }
            item.quantity = quantity;
            DataService.setCart(cart);
            this.updateCartBadge();
            return { success: true };
        }

        return { success: false, message: 'Item not found in cart' };
    },

    // Get cart with full product details
    getCartWithDetails() {
        const cart = this.getCartItems();
        return cart.map(item => ({
            ...item,
            product: DataService.getProductById(item.productId)
        })).filter(item => item.product); // Filter out items with deleted products
    },

    // Calculate cart total
    getCartTotal() {
        const items = this.getCartWithDetails();
        return items.reduce((total, item) => {
            return total + (item.product.price * item.quantity);
        }, 0);
    },

    // Get cart item count
    getCartCount() {
        const cart = this.getCartItems();
        return cart.reduce((count, item) => count + item.quantity, 0);
    },

    // Clear cart
    clearCart() {
        DataService.setCart([]);
        this.updateCartBadge();
    },

    // Update cart badge in UI
    updateCartBadge() {
        const badge = document.querySelector('.navbar-badge');
        const count = this.getCartCount();

        if (badge) {
            badge.textContent = count;
            badge.style.display = count > 0 ? 'flex' : 'none';
        }
    },

    // Checkout - create order
    checkout() {
        if (!AuthService.isAuthenticated()) {
            return { success: false, message: 'Please login to checkout' };
        }

        const items = this.getCartWithDetails();
        if (items.length === 0) {
            return { success: false, message: 'Cart is empty' };
        }

        const order = {
            id: `order_${Date.now()}`,
            userId: AuthService.getCurrentUser().id,
            items: items.map(item => ({
                productId: item.productId,
                productName: item.product.name,
                quantity: item.quantity,
                price: item.product.price
            })),
            total: this.getCartTotal(),
            status: 'pending',
            createdAt: new Date()
        };

        DataService.addOrder(order);
        this.clearCart();

        return { success: true, order };
    }
};

// Export
window.CartService = CartService;
