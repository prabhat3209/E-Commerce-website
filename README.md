# 💻📱 TechMarket - E-Commerce Marketplace

A modern, fully functional e-commerce marketplace for buying and selling laptops and mobile phones. Built with vanilla JavaScript, HTML5, and CSS3.

![TechMarket](https://img.shields.io/badge/TechMarket-E--Commerce-6366f1)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### 🛍️ Product Catalog
- **18+ Products**: 8 laptops and 10 mobile phones
- **11 Categories**: Gaming, Business, Ultrabook, 2-in-1, Budget, Workstation, Flagship, Mid-Range, Camera Phone, Gaming Phone
- Detailed product specifications and high-quality images
- Real-time product search and advanced filtering

### 🔍 Search & Filter
- Multi-level filtering (category, brand, condition, price range)
- Real-time search across products
- Sort options (price, newest, rating, name)
- Dynamic product count updates

### 🛒 Shopping Cart
- Add/remove items with quantity management
- Persistent cart across sessions (localStorage)
- Real-time price calculation
- Cart badge showing item count

### 👤 User Authentication
- Login/Register system
- Session management
- Protected routes for checkout and selling
- **Demo Account**: `demo@example.com` / `demo123`

### 💰 Seller Features
- List new products for sale
- Comprehensive product form with images, specs, pricing
- Products appear immediately in catalog
- Manage own listings

### 🎨 Premium Design
- **Vibrant UI**: Modern indigo/pink gradient theme
- **Animated Hero**: Gradient background with smooth animations
- **3D Effects**: Category cards with depth and hover effects
- **Gradient Overlays**: Product cards with colored shadows
- **Shine Animations**: Button hover effects
- **Glassmorphism**: Frosted navbar with backdrop blur
- **Fully Responsive**: Mobile, tablet, and desktop optimized

## 🚀 Quick Start

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd "Ecommerece website"
   ```

2. **Run a local server**
   
   Using Python:
   ```bash
   python -m http.server 8080
   ```
   
   Using Node.js (http-server):
   ```bash
   npx http-server -p 8080
   ```
   
   Using PHP:
   ```bash
   php -S localhost:8080
   ```

3. **Open in browser**
   ```
   http://localhost:8080
   ```

## 📁 Project Structure

```
Ecommerece website/
├── index.html              # Main HTML file
├── css/
│   ├── main.css           # Design system & utilities
│   ├── components.css     # Reusable components
│   └── pages.css          # Page-specific styles
├── js/
│   ├── data.js           # Sample data & storage service
│   ├── auth.js           # Authentication system
│   ├── cart.js           # Shopping cart functionality
│   ├── products.js       # Product filtering & rendering
│   └── app.js            # Main application & routing
└── README.md
```

## 💻 Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Architecture**: Single Page Application (SPA)
- **Data Persistence**: localStorage
- **Fonts**: Google Fonts (Inter, Outfit)
- **Icons**: Unicode emoji icons
- **Images**: Unsplash API

## 🎨 Design Highlights

### Color Palette
- **Primary**: Indigo (#6366f1)
- **Secondary**: Pink (#ec4899)
- **Accent**: Amber (#f59e0b)
- **Gradients**: Multi-color animated gradients

### Features
- Animated gradient hero background
- 3D hover effects on category cards
- Gradient overlays on product cards
- Colored shadows throughout
- Shine animations on buttons
- Smooth micro-interactions
- Dark mode support (Ctrl+D)

## 📱 Screenshots

### Homepage
Beautiful hero section with animated gradient background and featured products.

### Product Catalog
Advanced filtering with category, brand, condition, and price range options.

### Shopping Cart
Clean cart interface with quantity controls and order summary.

### Product Details
Comprehensive product information with specifications and clear CTAs.

## 🔧 Features in Detail

### User Flows

**Buyer Flow:**
1. Browse products by category (Laptops/Mobiles)
2. Filter by brand, category, condition, price
3. View product details
4. Add to cart
5. Checkout (requires login)

**Seller Flow:**
1. Login/Register
2. Navigate to Sell page
3. Fill product form with details
4. Submit - product appears in catalog

### Data Management
- Products stored in localStorage
- User sessions managed with localStorage
- Cart persists across page refreshes
- Orders tracked and stored locally

## 🌟 Key Differentiators

1. **Zero Dependencies**: Pure vanilla JavaScript, no frameworks
2. **Premium UI**: Modern design with animations and 3D effects
3. **Fully Functional**: Complete e-commerce features
4. **Responsive**: Works on all devices
5. **Performance**: Fast load times, smooth animations
6. **SEO Optimized**: Semantic HTML, proper meta tags

## 🛠️ Development

### Local Development
1. Make changes to HTML/CSS/JS files
2. Refresh browser to see updates
3. No build step required!

### Adding Products
Edit `js/data.js` to add more sample products to the catalog.

### Customizing Styles
- **Colors**: Edit CSS variables in `css/main.css`
- **Components**: Modify `css/components.css`
- **Pages**: Update `css/pages.css`

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Created with ❤️ for tech enthusiasts

## 🔮 Future Enhancements

- Payment gateway integration
- User reviews and ratings system
- Advanced product comparison
- Wishlist functionality
- Email notifications
- Admin dashboard
- Real-time image upload
- Order tracking
- Social sharing

## 🙏 Acknowledgments

- Product images from [Unsplash](https://unsplash.com)
- Fonts from [Google Fonts](https://fonts.google.com)
- Inspiration from modern e-commerce platforms

---

⭐ **Star this repo if you found it helpful!**

📧 **Questions?** Open an issue or reach out!

🚀 **Live Demo**: [Add your deployed URL here]
