// Main functionality for the website
document.addEventListener('DOMContentLoaded', function() {
    // Initialize cart count
    cartManager.updateCartCount();

    // Search functionality
    setupSearch();

    // Product rendering
    if (document.getElementById('productsContainer')) {
        renderProducts();
    }

    // Blog rendering
    if (document.getElementById('blogContainer')) {
        renderBlogPosts();
    }

    // Cart rendering
    if (document.getElementById('cartItems')) {
        renderCart();
    }

    // Mobile menu toggle
    setupMobileMenu();
});

function setupSearch() {
    const searchToggle = document.getElementById('searchToggle');
    const searchBox = document.getElementById('searchBox');
    
    if (searchToggle && searchBox) {
        searchToggle.addEventListener('change', function() {
            if (this.checked) {
                searchBox.style.display = 'block';
                searchBox.focus();
            } else {
                searchBox.style.display = 'none';
                searchBox.value = '';
                if (document.getElementById('productsContainer')) {
                    renderProducts();
                }
            }
        });

        searchBox.addEventListener('input', function() {
            const query = this.value;
            filterProducts(query);
        });
    }
}

function renderProducts(products = null) {
    const container = document.getElementById('productsContainer');
    if (!container) return;

    const productsToRender = products || productManager.getProducts();
    
    if (productsToRender.length === 0) {
        container.innerHTML = '<p class="no-products">No products found</p>';
        return;
    }

    container.innerHTML = productsToRender.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name} ${product.color}" onerror="this.src='https://via.placeholder.com/300x400?text=${product.name}+${product.color}'">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-color">${product.color}</p>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <div class="size-selector">
                    <label>Size:</label>
                    <select class="size-select" data-product-id="${product.id}">
                        ${product.sizes.map(size => `<option value="${size}">${size}</option>`).join('')}
                    </select>
                </div>
                <button class="btn-add-to-cart" onclick="addToCartFromProduct('${product.id}')">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

function filterProducts(query) {
    const filtered = productManager.searchProducts(query);
    renderProducts(filtered);
}

function addToCartFromProduct(productId) {
    const selectElement = document.querySelector(`.size-select[data-product-id="${productId}"]`);
    const size = selectElement ? selectElement.value : 'M';
    cartManager.addToCart(productId, size, 1);
    showNotification('Product added to cart!');
}

function renderBlogPosts() {
    const container = document.getElementById('blogContainer');
    if (!container) return;

    const posts = blogManager.getPosts();
    
    if (posts.length === 0) {
        container.innerHTML = '<p>No blog posts available</p>';
        return;
    }

    container.innerHTML = posts.map(post => `
        <article class="blog-post">
            <img src="${post.image}" alt="${post.title}" onerror="this.src='https://via.placeholder.com/600x300'">
            <div class="blog-content">
                <h2>${post.title}</h2>
                <div class="blog-meta">
                    <span>By ${post.author}</span>
                    <span>${new Date(post.date).toLocaleDateString()}</span>
                </div>
                <p>${post.content.substring(0, 200)}...</p>
                <a href="blog.html#post-${post.id}" class="read-more">Read More</a>
            </div>
        </article>
    `).join('');
}

function renderCart() {
    const container = document.getElementById('cartItems');
    if (!container) return;

    const cart = cartManager.getCart();
    const total = cartManager.getCartTotal();

    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        document.getElementById('cartTotal').textContent = '$0.00';
        document.getElementById('billingSection').style.display = 'none';
        return;
    }

    document.getElementById('billingSection').style.display = 'block';

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.productName}" onerror="this.src='https://via.placeholder.com/100'">
            <div class="cart-item-info">
                <h3>${item.productName} - ${item.productColor}</h3>
                <p>Size: ${item.size}</p>
                <p class="item-price">$${item.price.toFixed(2)} each</p>
            </div>
            <div class="cart-item-controls">
                <button onclick="updateCartQuantity('${item.id}', ${item.quantity - 1})" class="qty-btn">-</button>
                <span class="qty-display">${item.quantity}</span>
                <button onclick="updateCartQuantity('${item.id}', ${item.quantity + 1})" class="qty-btn">+</button>
                <button onclick="removeCartItem('${item.id}')" class="btn-remove">Remove</button>
            </div>
            <div class="cart-item-total">
                $${(item.price * item.quantity).toFixed(2)}
            </div>
        </div>
    `).join('');

    document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
}

function updateCartQuantity(itemId, quantity) {
    cartManager.updateCartItem(itemId, quantity);
    renderCart();
    showNotification('Cart updated!');
}

function removeCartItem(itemId) {
    cartManager.removeCartItem(itemId);
    renderCart();
    showNotification('Item removed from cart!');
}

function setupMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            nav.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
                nav.classList.remove('active');
            }
        });
    }
}

function showNotification(message) {
    // Create a simple notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

