// Cart management with CRUD operations
class CartManager {
    constructor() {
        this.storageKey = 'aqacker_cart';
    }

    getCart() {
        const cart = localStorage.getItem(this.storageKey);
        return cart ? JSON.parse(cart) : [];
    }

    addToCart(productId, size, quantity = 1) {
        const cart = this.getCart();
        const existingItem = cart.find(item => item.productId === productId && item.size === size);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            const product = productManager.getProduct(productId);
            if (product) {
                cart.push({
                    id: Date.now().toString(),
                    productId,
                    size,
                    quantity,
                    productName: product.name,
                    productColor: product.color,
                    price: product.price,
                    image: product.image
                });
            }
        }
        localStorage.setItem(this.storageKey, JSON.stringify(cart));
        this.updateCartCount();
        return cart;
    }

    updateCartItem(itemId, quantity) {
        const cart = this.getCart();
        const item = cart.find(item => item.id === itemId);
        if (item) {
            if (quantity <= 0) {
                return this.removeCartItem(itemId);
            }
            item.quantity = quantity;
            localStorage.setItem(this.storageKey, JSON.stringify(cart));
            this.updateCartCount();
        }
        return cart;
    }

    removeCartItem(itemId) {
        const cart = this.getCart();
        const filtered = cart.filter(item => item.id !== itemId);
        localStorage.setItem(this.storageKey, JSON.stringify(filtered));
        this.updateCartCount();
        return filtered;
    }

    clearCart() {
        localStorage.setItem(this.storageKey, JSON.stringify([]));
        this.updateCartCount();
    }

    getCartTotal() {
        const cart = this.getCart();
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getCartCount() {
        const cart = this.getCart();
        return cart.reduce((count, item) => count + item.quantity, 0);
    }

    updateCartCount() {
        const count = this.getCartCount();
        const cartBadge = document.querySelector('.cart-count');
        if (cartBadge) {
            cartBadge.textContent = count;
            cartBadge.style.display = count > 0 ? 'block' : 'none';
        }
    }
}

// Export for use in other files
const cartManager = new CartManager();

