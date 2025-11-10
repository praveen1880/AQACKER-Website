// Admin panel functionality
class AdminManager {
    constructor() {
        this.currentSection = 'products';
    }

    init() {
        this.renderProducts();
        this.renderCartItems();
        this.renderBlogPosts();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Tab navigation
        document.querySelectorAll('.admin-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const section = e.target.dataset.section;
                this.switchSection(section);
            });
        });

        // Product form
        const productForm = document.getElementById('productForm');
        if (productForm) {
            productForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleProductSubmit();
            });
        }

        // Blog form
        const blogForm = document.getElementById('blogForm');
        if (blogForm) {
            blogForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleBlogSubmit();
            });
        }
    }

    switchSection(section) {
        this.currentSection = section;
        document.querySelectorAll('.admin-section').forEach(sec => {
            sec.classList.remove('active');
        });
        document.querySelectorAll('.admin-tab').forEach(tab => {
            tab.classList.remove('active');
        });

        document.getElementById(`${section}Section`).classList.add('active');
        document.querySelector(`[data-section="${section}"]`).classList.add('active');
    }

    // Products management
    renderProducts() {
        const products = productManager.getProducts();
        const container = document.getElementById('productsList');
        if (!container) return;

        if (products.length === 0) {
            container.innerHTML = '<div class="empty-state">No products available. Add your first product above.</div>';
            return;
        }

        container.innerHTML = products.map(product => `
            <div class="admin-item">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/100'">
                <div class="item-info">
                    <h3>${product.name} - ${product.color}</h3>
                    <p>$${product.price} | Sizes: ${product.sizes.join(', ')}</p>
                </div>
                <div class="item-actions">
                    <button onclick="adminManager.editProduct('${product.id}')" class="btn-edit">Edit</button>
                    <button onclick="adminManager.deleteProduct('${product.id}')" class="btn-delete">Delete</button>
                </div>
            </div>
        `).join('');
    }

    handleProductSubmit() {
        const form = document.getElementById('productForm');
        const formData = new FormData(form);
        const productId = document.getElementById('productId').value;

        const product = {
            name: formData.get('name'),
            color: formData.get('color'),
            price: parseFloat(formData.get('price')),
            sizes: formData.get('sizes').split(',').map(s => s.trim()),
            description: formData.get('description'),
            image: formData.get('image') || 'images/products/placeholder.jpg'
        };

        if (productId) {
            productManager.updateProduct(productId, product);
        } else {
            productManager.addProduct(product);
        }

        form.reset();
        document.getElementById('productId').value = '';
        this.renderProducts();
        alert('Product saved successfully!');
    }

    editProduct(id) {
        const product = productManager.getProduct(id);
        if (product) {
            document.getElementById('productId').value = product.id;
            document.getElementById('productName').value = product.name;
            document.getElementById('productColor').value = product.color;
            document.getElementById('productPrice').value = product.price;
            document.getElementById('productSizes').value = product.sizes.join(', ');
            document.getElementById('productDescription').value = product.description;
            document.getElementById('productImage').value = product.image;
            document.getElementById('productForm').scrollIntoView({ behavior: 'smooth' });
        }
    }

    deleteProduct(id) {
        if (confirm('Are you sure you want to delete this product?')) {
            productManager.deleteProduct(id);
            this.renderProducts();
        }
    }

    // Cart items management
    renderCartItems() {
        const cart = cartManager.getCart();
        const container = document.getElementById('cartItemsList');
        if (!container) return;

        if (cart.length === 0) {
            container.innerHTML = '<div class="empty-state">No items in cart</div>';
            return;
        }

        container.innerHTML = cart.map(item => `
            <div class="admin-item">
                <img src="${item.image}" alt="${item.productName}" onerror="this.src='https://via.placeholder.com/100'">
                <div class="item-info">
                    <h3>${item.productName} - ${item.productColor}</h3>
                    <p>Size: ${item.size} | Qty: ${item.quantity} | $${item.price} each</p>
                    <p>Total: $${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <div class="item-actions">
                    <button onclick="adminManager.updateCartItemQty('${item.id}', ${item.quantity - 1})" class="btn-edit">-</button>
                    <button onclick="adminManager.updateCartItemQty('${item.id}', ${item.quantity + 1})" class="btn-edit">+</button>
                    <button onclick="adminManager.removeCartItem('${item.id}')" class="btn-delete">Remove</button>
                </div>
            </div>
        `).join('');
    }

    updateCartItemQty(itemId, quantity) {
        cartManager.updateCartItem(itemId, quantity);
        this.renderCartItems();
        // Update cart count if on a page with cart icon
        if (typeof cartManager !== 'undefined') {
            cartManager.updateCartCount();
        }
    }

    removeCartItem(id) {
        cartManager.removeCartItem(id);
        this.renderCartItems();
        // Update cart count if on a page with cart icon
        if (typeof cartManager !== 'undefined') {
            cartManager.updateCartCount();
        }
    }

    // Blog posts management
    renderBlogPosts() {
        const posts = blogManager.getPosts();
        const container = document.getElementById('blogPostsList');
        if (!container) return;

        if (posts.length === 0) {
            container.innerHTML = '<div class="empty-state">No blog posts available. Add your first post above.</div>';
            return;
        }

        container.innerHTML = posts.map(post => `
            <div class="admin-item">
                <div class="item-info">
                    <h3>${post.title}</h3>
                    <p>By ${post.author} | ${new Date(post.date).toLocaleDateString()}</p>
                    <p>${post.content.substring(0, 100)}...</p>
                </div>
                <div class="item-actions">
                    <button onclick="adminManager.editBlogPost('${post.id}')" class="btn-edit">Edit</button>
                    <button onclick="adminManager.deleteBlogPost('${post.id}')" class="btn-delete">Delete</button>
                </div>
            </div>
        `).join('');
    }

    handleBlogSubmit() {
        const form = document.getElementById('blogForm');
        const formData = new FormData(form);
        const postId = document.getElementById('blogPostId').value;

        const post = {
            title: formData.get('title'),
            content: formData.get('content'),
            author: formData.get('author'),
            image: formData.get('image') || 'images/banner.jpg'
        };

        if (postId) {
            blogManager.updatePost(postId, post);
        } else {
            blogManager.addPost(post);
        }

        form.reset();
        document.getElementById('blogPostId').value = '';
        this.renderBlogPosts();
        alert('Blog post saved successfully!');
    }

    editBlogPost(id) {
        const post = blogManager.getPost(id);
        if (post) {
            document.getElementById('blogPostId').value = post.id;
            document.getElementById('blogTitle').value = post.title;
            document.getElementById('blogContent').value = post.content;
            document.getElementById('blogAuthor').value = post.author;
            document.getElementById('blogImage').value = post.image;
            document.getElementById('blogForm').scrollIntoView({ behavior: 'smooth' });
        }
    }

    deleteBlogPost(id) {
        if (confirm('Are you sure you want to delete this blog post?')) {
            blogManager.deletePost(id);
            this.renderBlogPosts();
        }
    }
}

// Export for use in other files
const adminManager = new AdminManager();

