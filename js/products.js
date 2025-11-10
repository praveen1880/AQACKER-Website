// Products data management with CRUD operations
class ProductManager {
    constructor() {
        this.storageKey = 'aqacker_products';
        this.init();
    }

    init() {
        // Initialize with default products if none exist
        if (!this.getProducts() || this.getProducts().length === 0) {
            this.setDefaultProducts();
        }
    }

    setDefaultProducts() {
        const defaultProducts = [
            {
                id: '1',
                name: 'Oversized T-shirt',
                color: 'Black',
                price: 29.99,
                sizes: ['S', 'M', 'L', 'XL'],
                image: 'images/products/tshirt-black.jpg',
                description: 'Comfortable oversized t-shirt in black'
            },
            {
                id: '2',
                name: 'Oversized T-shirt',
                color: 'White',
                price: 29.99,
                sizes: ['S', 'M', 'L', 'XL'],
                image: 'images/products/tshirt-white.jpg',
                description: 'Comfortable oversized t-shirt in white'
            }
        ];
        localStorage.setItem(this.storageKey, JSON.stringify(defaultProducts));
    }

    getProducts() {
        const products = localStorage.getItem(this.storageKey);
        return products ? JSON.parse(products) : [];
    }

    getProduct(id) {
        const products = this.getProducts();
        return products.find(p => p.id === id);
    }

    addProduct(product) {
        const products = this.getProducts();
        const newProduct = {
            ...product,
            id: Date.now().toString()
        };
        products.push(newProduct);
        localStorage.setItem(this.storageKey, JSON.stringify(products));
        return newProduct;
    }

    updateProduct(id, updatedProduct) {
        const products = this.getProducts();
        const index = products.findIndex(p => p.id === id);
        if (index !== -1) {
            products[index] = { ...products[index], ...updatedProduct, id };
            localStorage.setItem(this.storageKey, JSON.stringify(products));
            return products[index];
        }
        return null;
    }

    deleteProduct(id) {
        const products = this.getProducts();
        const filtered = products.filter(p => p.id !== id);
        localStorage.setItem(this.storageKey, JSON.stringify(filtered));
        return true;
    }

    searchProducts(query) {
        const products = this.getProducts();
        if (!query) return products;
        const lowerQuery = query.toLowerCase();
        return products.filter(p => 
            p.name.toLowerCase().includes(lowerQuery) ||
            p.color.toLowerCase().includes(lowerQuery) ||
            p.description.toLowerCase().includes(lowerQuery)
        );
    }
}

// Export for use in other files
const productManager = new ProductManager();

