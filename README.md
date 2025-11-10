# AQACKER Clothing Brand Website

A complete e-commerce website for AQACKER clothing brand built with HTML, CSS, and JavaScript.

## Features

- **Product Management**: Browse and manage oversized t-shirts in black and white with size options (S, M, L, XL)
- **Shopping Cart**: Add products to cart with full CRUD operations (Create, Read, Update, Delete)
- **Dynamic QR Code**: Generate QR codes for payment with order details
- **Bill Printing**: Print formatted invoices
- **Blog**: Functional blog with posts management
- **Admin Panel**: Manage products, cart items, and blog posts
- **Search Functionality**: Search products by name, color, or description
- **Responsive Design**: Mobile-friendly design that works on all devices

## File Structure

```
/
├── index.html          # Home page
├── shop.html           # Shop page
├── blog.html           # Blog page
├── contact.html        # Contact information page
├── cart.html           # Shopping cart and billing page
├── admin.html          # Admin panel
├── css/
│   ├── style.css       # Main stylesheet
│   ├── cart.css        # Cart page styles
│   ├── admin.css       # Admin panel styles
│   └── blog.css        # Blog page styles
├── js/
│   ├── main.js         # Main functionality
│   ├── products.js     # Product management
│   ├── cart.js         # Cart management
│   ├── blog.js         # Blog management
│   └── admin.js        # Admin panel functionality
├── images/
│   ├── banner.jpg      # Banner image (placeholder)
│   └── products/       # Product images directory
└── README.md
```

## Setup Instructions

1. **Clone or download** this repository
2. **Open** `index.html` in a web browser
3. **Replace placeholder images** in the `images/` directory with your actual images:
   - `images/banner.jpg` - Banner image
   - `images/products/tshirt-black.jpg` - Black t-shirt image
   - `images/products/tshirt-white.jpg` - White t-shirt image

## Usage

### Adding Products to Cart
1. Browse products on the home or shop page
2. Select a size (S, M, L, XL)
3. Click "Add to Cart"
4. View cart by clicking the cart icon

### Managing Cart
1. Go to the cart page
2. Update quantities using +/- buttons
3. Remove items using the "Remove" button
4. Fill in billing information
5. Click "Pay Now" to generate QR code
6. Click "Print Bill" to print the invoice

### Admin Panel
1. Navigate to the admin panel
2. Manage products, cart items, and blog posts
3. Add, edit, or delete items using the forms

## Technologies Used

- HTML5
- CSS3 (with responsive design)
- JavaScript (Vanilla JS)
- QRCode.js library (via CDN)
- localStorage for data persistence

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- All data is stored in localStorage (browser storage)
- Images use placeholder paths that should be replaced with actual images
- QR code generation requires an internet connection (CDN library)
- The website is frontend-only (no backend server required)

## License

© 2025 AQACKER™. All rights reserved.

