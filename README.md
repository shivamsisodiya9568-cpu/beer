# 🍺 Taau Daaru Baaz Beer Shop

## Premium Beer Collection Website

A complete, professional, and feature-rich single-page website for **Taau Daaru Baaz Beer Shop** — a premium beer retailer specializing in craft beers, imported brews, and local favorites.

![Beer Shop](https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=1200&h=400&fit=crop)

---

## 📋 Table of Contents

- [Project Description](#project-description)
- [Features](#features)
- [File Structure](#file-structure)
- [Installation Guide](#installation-guide)
- [Customization Instructions](#customization-instructions)
- [GitHub Pages Deployment Guide](#github-pages-deployment-guide)
- [Browser Support](#browser-support)
- [Performance](#performance)
- [Credits & Resources](#credits--resources)
- [License](#license)

---

## 📖 Project Description

**Taau Daaru Baaz Beer Shop** is a modern, premium website built entirely with vanilla HTML, CSS, and JavaScript. It showcases a comprehensive beer collection with 54+ products across multiple categories, complete with pricing, ratings, descriptions, and discount tags.

The website features a stunning **dark theme** with **glassmorphism effects**, **smooth gradients**, and **advanced animations** throughout. It is fully responsive and optimized for desktop, tablet, and mobile devices.

### Business Information

| Detail | Information |
|--------|-------------|
| **Business Name** | Taau Daaru Baaz Beer Shop |
| **Address** | 42, Brewery Lane, MG Road, Mumbai, Maharashtra 400001, India |
| **Phone** | +91 98765 43210 / +91 98765 43211 |
| **Email** | info@taaudaarubaaz.com / orders@taaudaarubaaz.com |
| **Hours** | Mon-Fri: 10AM-10PM, Sat: 10AM-11PM, Sun: 12PM-9PM |

---

## ✨ Features

### Design
- 🎨 **Dark Theme** — Rich, premium dark color scheme with amber/gold accents
- 🪟 **Glassmorphism Effects** — Frosted glass cards with backdrop blur
- 🌊 **Smooth Gradients** — Beautiful gradient backgrounds and text
- 📱 **Fully Responsive** — Optimized for desktop, tablet, and mobile
- 🖼️ **High-Quality Images** — Professional royalty-free images from Unsplash
- 🎯 **Professional Branding** — Custom SVG logo and consistent design language

### Animations
- 🔄 **Loading Animation** — Beer glass filling animation with progress bar
- 📜 **Scroll Animations** — Fade-in, slide-in, and reveal effects on scroll
- ✨ **Hover Effects** — Card tilts, image zooms, button ripples, and glows
- 🎈 **Floating Elements** — Background floating beer emojis and hop leaves
- 🔝 **Smooth Transitions** — CSS transitions on all interactive elements
- 🌟 **Particle Effects** — Animated particles in the hero section
- 🖱️ **Parallax Scrolling** — Hero background moves at different speed

### Sections (14 Total)
1. 🏠 **Hero** — Full-screen hero with stats counter and call-to-action
2. 📖 **About Us** — Company story with feature highlights
3. ⭐ **Featured Beers** — 6 hand-picked featured products
4. 👑 **Premium Collection** — Horizontal slider with 6 premium products
5. 🏷️ **Popular Brands** — 12 brand cards with product counts
6. 🆕 **New Arrivals** — 4 newly added products
7. 🔥 **Special Offers** — Countdown timer deal + 3 special offer cards
8. 📂 **Beer Categories** — 6 category cards with hover effects
9. 🛒 **All Products** — 48+ products with filter & sort (54+ total)
10. 💬 **Customer Reviews** — Auto-rotating testimonial slider with 6 reviews
11. 🖼️ **Gallery** — Masonry-style image grid with lightbox viewer
12. ❓ **FAQ** — 8 accordion-style frequently asked questions
13. 📧 **Newsletter** — Email subscription with validation
14. 📞 **Contact** — Contact form with validation + business info + map + social links

### JavaScript Features
- 🔍 **Product Search** — Real-time search overlay with suggestions
- 🏷️ **Category Filter** — Filter products by beer type
- 📊 **Product Sorting** — Sort by price, rating, or name
- 🎠 **Image Slider** — Premium collection horizontal slider with drag
- 💬 **Testimonial Slider** — Auto-rotating reviews with dots navigation
- ⏱️ **Countdown Timer** — Live countdown for special offers
- 📈 **Animated Counters** — Numbers count up when scrolled into view
- 📋 **Form Validation** — Real-time validation for contact & newsletter forms
- 🔝 **Scroll to Top** — Animated back-to-top button
- 🍔 **Mobile Menu** — Responsive hamburger menu with smooth transitions
- 🖱️ **3D Card Tilt** — Mouse-following tilt effect on product cards
- 📸 **Lightbox Gallery** — Full-screen image viewer with keyboard navigation
- 🔗 **Smooth Scrolling** — Smooth anchor link navigation
- 🛒 **Cart Counter** — Interactive add-to-cart with animated counter
- 👁️ **Quick View** — Quick product preview modal

### Technical
- ⚡ **Fast Loading** — Optimized with lazy loading images
- ♿ **Accessible** — ARIA labels, semantic HTML, keyboard navigation
- 🔍 **SEO Friendly** — Meta tags, Open Graph, semantic structure
- 🖨️ **Print Ready** — Print-optimized styles
- 📝 **Well Commented** — Organized, readable code with section comments
- 🧹 **Clean Structure** — Consistent naming conventions and formatting

---

## 📁 File Structure

```
taau-daaru-baaz/
│
├── index.html          # Main HTML file (complete website structure)
├── style.css           # All CSS styles (dark theme, animations, responsive)
├── script.js           # All JavaScript functionality
├── README.md           # This documentation file
│
└── (No build tools or dependencies required!)
```

### File Sizes (Approximate)
- `index.html` — ~50KB (1600+ lines of HTML)
- `style.css` — ~45KB (1800+ lines of CSS)
- `script.js` — ~25KB (600+ lines of JavaScript)

---

## 🚀 Installation Guide

This is a **static website** — no build tools, package managers, or dependencies required!

### Option 1: Direct Open
1. Download all 4 files to a folder
2. Open `index.html` in your web browser
3. Done! ✅

### Option 2: Local Server (Recommended)
Using Python:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Using Node.js:
```bash
npx serve .
```

Using PHP:
```bash
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

### Option 3: VS Code Live Server
1. Install the **Live Server** extension in VS Code
2. Open the project folder in VS Code
3. Right-click `index.html` → **Open with Live Server**

---

## 🎨 Customization Instructions

### Changing Colors
Edit the CSS custom properties in `style.css` at the top:

```css
:root {
    --bg-primary: #0a0a0f;        /* Main background */
    --accent-gold: #F59E0B;        /* Primary accent color */
    --accent-gold-light: #FCD34D;  /* Light accent */
    --accent-orange: #EA580C;      /* Secondary accent */
    /* ... more variables */
}
```

### Changing Business Information
Edit the following in `index.html`:
- **Business Name**: Search for "Taau Daaru Baaz" and replace
- **Address**: Find the contact section and map section
- **Phone/Email**: Update in contact section and footer
- **Opening Hours**: Update in contact section and footer
- **Social Links**: Update href attributes on social icons

### Adding/Removing Products
Each product card in `index.html` follows this structure:

```html
<div class="product-card" data-category="ipa" data-price="9.99" data-rating="5" data-name="Product Name">
    <div class="product-badge featured">⭐ Featured</div>
    <div class="product-discount">-20%</div>
    <div class="product-image">
        <img src="image-url.jpg" alt="Product Name" loading="lazy">
        <div class="product-overlay">
            <button class="quick-view-btn">👁 Quick View</button>
            <button class="add-cart-btn">🛒 Add to Cart</button>
        </div>
    </div>
    <div class="product-info">
        <span class="product-category">Category</span>
        <h3 class="product-name">Product Name</h3>
        <p class="product-desc">Description text here.</p>
        <div class="product-rating">
            <div class="stars">★★★★★</div>
            <span class="rating-count">(128)</span>
        </div>
        <div class="product-price">
            <span class="price-current">$9.99</span>
            <span class="price-old">$12.99</span>
        </div>
    </div>
</div>
```

### Changing Images
Replace Unsplash URLs with your own image URLs:
```
https://images.unsplash.com/photo-XXX?w=400&h=500&fit=crop
```

### Adding New Sections
Copy an existing section structure and modify:
```html
<section class="section" id="new-section">
    <div class="container">
        <div class="section-header scroll-animate" data-animation="fadeInUp">
            <span class="section-badge">Badge Text</span>
            <h2 class="section-title">Section <span class="highlight">Title</span></h2>
            <p class="section-description">Description text.</p>
        </div>
        <!-- Your content here -->
    </div>
</section>
```

### Adjusting Animations
In `style.css`, modify animation durations and easing:
```css
--transition-fast: 0.2s ease;
--transition-normal: 0.3s ease;
--transition-slow: 0.5s ease;
```

### Customizing the Preloader
Edit the `#preloader` styles in `style.css` and the HTML structure in `index.html`.

---

## 🌐 GitHub Pages Deployment Guide

Deploy your website for **free** on GitHub Pages in minutes:

### Step 1: Create a GitHub Repository
1. Go to [github.com](https://github.com) and sign in
2. Click **New Repository** (the green button)
3. Name it `taau-daaru-baaz` (or your preferred name)
4. Set visibility to **Public**
5. Click **Create repository**

### Step 2: Upload Files
You have two options:

**Option A: Using the Web Interface**
1. Click **Upload files** in your repository
2. Drag and drop all 4 files (`index.html`, `style.css`, `script.js`, `README.md`)
3. Add a commit message: "Initial commit - Beer shop website"
4. Click **Commit changes**

**Option B: Using Git CLI**
```bash
# Clone your repository
git clone https://github.com/YOUR-USERNAME/taau-daaru-baaz.git
cd taau-daaru-baaz

# Copy all project files into the folder
# Then commit and push
git add .
git commit -m "Initial commit - Beer shop website"
git push origin main
```

### Step 3: Enable GitHub Pages
1. Go to your repository **Settings**
2. Scroll down to **Pages** in the left sidebar
3. Under **Source**, select **Deploy from a branch**
4. Select branch: **main** (or **master**)
5. Select folder: **/ (root)**
6. Click **Save**

### Step 4: Access Your Website
Your site will be live at:
```
https://YOUR-USERNAME.github.io/taau-daaru-baaz/
```

It may take 1-3 minutes for the site to go live. You'll see a green checkmark when deployment is complete.

### Optional: Custom Domain
1. In **Settings > Pages**, find **Custom domain**
2. Enter your domain name (e.g., `www.taaudaarubaaz.com`)
3. Follow GitHub's instructions to configure DNS records
4. Enable **Enforce HTTPS** for security

---

## 🌐 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Full Support |
| Firefox | 88+ | ✅ Full Support |
| Safari | 14+ | ✅ Full Support |
| Edge | 90+ | ✅ Full Support |
| Opera | 76+ | ✅ Full Support |

---

## ⚡ Performance

- **No external dependencies** — Only Google Fonts loaded via CDN
- **Lazy loading** — All images use `loading="lazy"` attribute
- **Optimized images** — Resized via Unsplash URL parameters
- **Minimal JavaScript** — Vanilla JS, no frameworks
- **CSS animations** — Hardware-accelerated transforms
- **Debounced scroll handlers** — Prevents performance issues

---

## 📸 Image Credits

All images are sourced from [Unsplash](https://unsplash.com/) — a platform offering free, high-quality, royalty-free images.

- Beer shop images: Various Unsplash contributors
- Logo: Custom SVG design (no external resources needed)

---

## 📄 License

This project is created for **Taau Daaru Baaz Beer Shop**. All business information, branding, and content are sample data for demonstration purposes.

You are free to:
- ✅ Use this code for personal or commercial projects
- ✅ Modify and customize as needed
- ✅ Deploy on any hosting platform

---

## 💬 Support

For questions, issues, or customizations:
- 📧 Email: info@taaudaarubaaz.com
- 📞 Phone: +91 98765 43210

---

<div align="center">

**🍺 Taau Daaru Baaz Beer Shop — Premium Beer Collection**

*Made with ❤️ and HTML, CSS, JavaScript*

</div>
