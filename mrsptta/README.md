# MRSP Table Tennis Academy Website

A modern, responsive website for MRSP Table Tennis Academy located in Akkayyapalem, Visakhapatnam. Built with HTML5, CSS3, and JavaScript, featuring a mobile-first design and comprehensive functionality.

## 🏓 Features

### Core Features
- **Responsive Design**: Mobile-first approach with tablet and desktop optimization
- **Modern UI/UX**: Clean, professional design with table tennis branding
- **Fast Loading**: Optimized images and efficient code structure
- **SEO Optimized**: Meta tags, structured data, and semantic HTML

### Pages & Sections
1. **Home Page**
   - Hero section with call-to-action buttons
   - Statistics showcase (students, wins, experience, champions)
   - Smooth scrolling navigation

2. **About Section**
   - Academy history and mission
   - Facility highlights
   - Professional presentation

3. **Programs Section**
   - Three training tiers (Beginner, Intermediate, Advanced)
   - Pricing information
   - Additional services (Video Analysis, Fitness Training, Tournament Coaching)

4. **Coaches Section**
   - Professional coach profiles
   - Achievements and specialties
   - Experience details

5. **Testimonials**
   - Student success stories
   - Auto-rotating slider
   - Interactive navigation

6. **Photo Gallery**
   - Filterable by category (Training, Tournaments, Facility, Achievements)
   - Lightbox functionality
   - Search capability
   - Lazy loading for performance

7. **Contact Section**
   - Registration form with validation
   - Contact information
   - Google Maps integration
   - Social media links

### Technical Features
- **Form Validation**: Real-time validation with error messages
- **Interactive Elements**: Hover effects, animations, and transitions
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support
- **Performance**: Optimized images, lazy loading, efficient CSS
- **Cross-browser**: Compatible with all modern browsers

## 🚀 Quick Start

### Prerequisites
- Modern web browser
- Text editor (VS Code, Sublime Text, etc.)
- Basic knowledge of HTML, CSS, and JavaScript

### Installation

1. **Clone or Download**
   ```bash
   # If using git
   git clone https://github.com/yourusername/mrsptta-website.git
   cd mrsptta-website
   
   # Or download and extract the ZIP file
   ```

2. **Open in Browser**
   ```bash
   # Simply open index.html in your web browser
   # Or use a local server for better development experience
   
   # Using Python (if installed)
   python -m http.server 8000
   
   # Using Node.js (if installed)
   npx serve .
   
   # Using PHP (if installed)
   php -S localhost:8000
   ```

3. **View Website**
   - Navigate to `http://localhost:8000` (if using local server)
   - Or open `index.html` directly in your browser

## 📁 Project Structure

```
mrsptta-website/
├── index.html              # Main HTML file
├── css/
│   ├── style.css           # Main stylesheet
│   └── responsive.css      # Responsive design rules
├── js/
│   ├── main.js             # Core functionality
│   ├── gallery.js          # Gallery and lightbox
│   └── contact.js          # Form validation and contact
├── assets/                 # Images and media files
│   ├── logo.png
│   ├── hero-table-tennis.jpg
│   ├── academy-facility.jpg
│   ├── coach-1.jpg
│   ├── coach-2.jpg
│   ├── coach-3.jpg
│   ├── student-1.jpg
│   ├── student-2.jpg
│   ├── parent-1.jpg
│   └── gallery/            # Gallery images
│       ├── training-1.jpg
│       ├── training-2.jpg
│       ├── tournament-1.jpg
│       ├── facility-1.jpg
│       └── achievement-1.jpg
└── README.md               # This file
```

## 🎨 Customization

### Colors and Branding
The website uses a custom color scheme that can be easily modified:

```css
/* Primary Colors */
--primary-color: #ff6b6b;
--secondary-color: #ee5a24;
--accent-color: #ffd700;

/* Background Colors */
--bg-light: #f8f9fa;
--bg-white: #ffffff;
--bg-dark: #2c3e50;
```

### Content Updates
1. **Text Content**: Edit the HTML files directly
2. **Images**: Replace images in the `assets/` folder
3. **Contact Information**: Update in `index.html` and `js/contact.js`
4. **Programs & Pricing**: Modify in the programs section of `index.html`

### Adding New Features
- **New Pages**: Create additional HTML files and link them
- **New Sections**: Add to existing `index.html` or create separate pages
- **JavaScript**: Extend functionality in existing JS files or create new ones

## 🌐 Deployment

### Netlify Deployment

1. **Prepare for Deployment**
   - Ensure all files are in the project directory
   - Test locally to ensure everything works

2. **Deploy to Netlify**
   ```bash
   # Option 1: Drag and Drop
   - Go to netlify.com
   - Drag your project folder to the deploy area
   - Your site will be live instantly

   # Option 2: Git Integration
   - Connect your GitHub repository
   - Netlify will auto-deploy on every push
   ```

3. **Custom Domain** (Optional)
   - Add your custom domain in Netlify settings
   - Update DNS records as instructed

### GitHub Pages Deployment

1. **Create Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/username/repository.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to repository Settings
   - Navigate to Pages section
   - Select source branch (usually `main`)
   - Your site will be available at `https://username.github.io/repository`

### Vercel Deployment

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

## 🔧 Configuration

### Google Maps Integration
To enable Google Maps functionality:

1. **Get API Key**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing
   - Enable Maps JavaScript API
   - Create credentials (API key)

2. **Add API Key**
   ```html
   <!-- Add this before closing </body> tag in index.html -->
   <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY"></script>
   ```

### Contact Form
The contact form currently simulates submission. To enable real form processing:

1. **Netlify Forms** (Recommended)
   ```html
   <!-- Add netlify attribute to form -->
   <form id="registration-form" netlify>
   ```

2. **Custom Backend**
   - Replace `simulateFormSubmission()` in `js/contact.js`
   - Implement actual API calls to your backend

### Analytics
Add Google Analytics or other tracking:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 📱 Mobile Optimization

The website is fully optimized for mobile devices:

- **Responsive Design**: Adapts to all screen sizes
- **Touch-Friendly**: Large buttons and touch targets
- **Fast Loading**: Optimized for mobile networks
- **Progressive Web App**: Can be installed on mobile devices

## 🔍 SEO Optimization

The website includes comprehensive SEO features:

- **Meta Tags**: Title, description, keywords
- **Open Graph**: Social media sharing
- **Structured Data**: Schema markup for better search results
- **Semantic HTML**: Proper heading hierarchy
- **Alt Text**: Descriptive image alt attributes
- **Sitemap**: XML sitemap for search engines

## 🛠️ Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📞 Support

For technical support or customization requests:

- **Email**: info@mrsptta.com
- **Phone**: +91 98765 43210
- **Address**: Akkayyapalem, Visakhapatnam, Andhra Pradesh

## 📄 License

This project is created for MRSP Table Tennis Academy. All rights reserved.

## 🎯 Future Enhancements

Potential improvements for future versions:

- **Blog Section**: News and updates
- **Online Booking**: Class scheduling system
- **Student Portal**: Progress tracking
- **E-commerce**: Equipment and merchandise
- **Multi-language**: Support for multiple languages
- **Advanced Analytics**: Detailed visitor tracking

---

**Built with ❤️ for MRSP Table Tennis Academy**

*Excellence in Table Tennis Training since 2013* 