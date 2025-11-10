// Blog posts management with CRUD operations
class BlogManager {
    constructor() {
        this.storageKey = 'aqacker_blog_posts';
        this.init();
    }

    init() {
        // Initialize with sample blog posts if none exist
        if (!this.getPosts() || this.getPosts().length === 0) {
            this.setDefaultPosts();
        }
    }

    setDefaultPosts() {
        const defaultPosts = [
            {
                id: '1',
                title: 'Welcome to AQACKER',
                content: 'Discover comfort and style with AQACKER. Our oversized t-shirts are designed for those who value both comfort and fashion. Made with premium materials, our clothing line represents the perfect blend of style and comfort.',
                author: 'AQACKER Team',
                date: new Date().toISOString(),
                image: 'images/banner.jpg'
            },
            {
                id: '2',
                title: 'The Art of Comfort',
                content: 'At AQACKER, we believe that comfort should never compromise style. Our collection is carefully curated to offer you the best of both worlds. Each piece is thoughtfully designed to make you feel confident and comfortable.',
                author: 'AQACKER Team',
                date: new Date(Date.now() - 86400000).toISOString(),
                image: 'images/banner.jpg'
            }
        ];
        localStorage.setItem(this.storageKey, JSON.stringify(defaultPosts));
    }

    getPosts() {
        const posts = localStorage.getItem(this.storageKey);
        return posts ? JSON.parse(posts) : [];
    }

    getPost(id) {
        const posts = this.getPosts();
        return posts.find(p => p.id === id);
    }

    addPost(post) {
        const posts = this.getPosts();
        const newPost = {
            ...post,
            id: Date.now().toString(),
            date: post.date || new Date().toISOString()
        };
        posts.unshift(newPost); // Add to beginning
        localStorage.setItem(this.storageKey, JSON.stringify(posts));
        return newPost;
    }

    updatePost(id, updatedPost) {
        const posts = this.getPosts();
        const index = posts.findIndex(p => p.id === id);
        if (index !== -1) {
            posts[index] = { ...posts[index], ...updatedPost, id };
            localStorage.setItem(this.storageKey, JSON.stringify(posts));
            return posts[index];
        }
        return null;
    }

    deletePost(id) {
        const posts = this.getPosts();
        const filtered = posts.filter(p => p.id !== id);
        localStorage.setItem(this.storageKey, JSON.stringify(filtered));
        return true;
    }
}

// Export for use in other files
const blogManager = new BlogManager();

