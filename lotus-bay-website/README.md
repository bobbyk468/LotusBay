# Lotus Bay – A Delicious Detour

A fully responsive static restaurant website for Lotus Bay, an authentic South Indian restaurant in Yelahanka, Bengaluru.

## Features

- **Responsive Design**: Mobile-first approach with breakpoints for tablet and desktop
- **Modern UI**: Clean, elegant Indian theme with smooth animations
- **SEO Optimized**: Semantic HTML, meta tags, and Open Graph support
- **Performance**: Lazy loading images, optimized CSS, minimal JavaScript
- **Accessibility**: ARIA labels, keyboard navigation, focus states
- **Interactive**: Smooth scrolling, hamburger menu, lightbox gallery

## Tech Stack

- HTML5
- CSS3 (Custom Properties, Flexbox, Grid)
- Vanilla JavaScript (ES6+)
- Font Awesome icons
- Google Fonts (Poppins)

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary (Dark Green) | `#1f3d2b` | Headers, text, buttons |
| Secondary (Gold) | `#c8a951` | Accents, highlights |
| Background (Cream) | `#f8f3dc` | Page background |
| White | `#ffffff` | Cards, overlays |

## Folder Structure

```
lotus-bay-website/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Main stylesheet
├── js/
│   └── script.js       # Main JavaScript
├── images/
│   ├── logo.svg        # Restaurant logo
│   ├── hero-bg.jpg     # Hero section background
│   ├── about-restaurant.jpg
│   ├── gallery-1.jpg to gallery-5.jpg
│   └── ...
├── assets/
│   └── menu.pdf        # Restaurant menu
└── README.md           # This file
```

## Setup & Deployment

### Local Development

1. Clone the repository
2. Open `index.html` in a browser
3. Or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve
   ```

### GitHub Pages Deployment

1. Create a new repository on GitHub
2. Push the code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Lotus Bay website"
   git branch -M main
   git remote add origin https://github.com/yourusername/lotus-bay-website.git
   git push -u origin main
   ```
3. Go to repository **Settings** → **Pages**
4. Set Source to "Deploy from a branch"
5. Select **main** branch and **/ (root)** folder
6. Click **Save**
7. Website will be available at `https://yourusername.github.io/lotus-bay-website/`

## Customization

### Images to Replace

Replace these placeholder images with actual high-quality photos:

1. `images/logo.svg` - Restaurant logo (keep or replace with PNG)
2. `images/hero-bg.jpg` - Hero section background (1920x1080 recommended)
3. `images/about-restaurant.jpg` - Restaurant interior photo
4. `images/order-bg.jpg` - Food/restaurant background
5. `images/gallery-*.jpg` - Food gallery images (already populated with menu images)
6. `images/favicon.png` - Browser tab icon (32x32 or 64x64)
7. `images/apple-touch-icon.png` - iOS home screen icon (180x180)

### Menu PDF

Replace `assets/menu.pdf` with the actual restaurant menu PDF.

### Social Links

Update these links in `index.html`:
- Instagram: `https://instagram.com/lotusbay`
- Facebook: `https://facebook.com/lotusbay`

### Google Maps

Update the Google Maps embed URL in the contact section with the exact location coordinates.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome for Android)

## Contact Information

- **Restaurant**: Lotus Bay
- **Email**: lotusbaybng@gmail.com
- **Phone**: +91 99634 25111 / +91 99634 27111
- **Address**: Plot no. 7, Sree Sai Layout, Singanayakahalli Village, Yelahanka, Bengaluru - 560119

## License

© 2024 Lotus Bay. All Rights Reserved.
