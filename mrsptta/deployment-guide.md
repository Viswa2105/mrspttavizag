# Deployment Guide - MRSP Table Tennis Academy Website

This guide provides detailed instructions for deploying the MRSPTTA website to various hosting platforms.

## 🚀 Quick Deployment Options

### Option 1: Netlify (Recommended - Easiest)
### Option 2: GitHub Pages (Free)
### Option 3: Vercel (Modern & Fast)
### Option 4: Traditional Web Hosting

---

## 📋 Pre-Deployment Checklist

Before deploying, ensure you have:

- [ ] All files are in the correct directory structure
- [ ] `index.html` is in the root directory
- [ ] All CSS and JS files are properly linked
- [ ] Images are in the `assets/` folder
- [ ] Contact form is working (test locally)
- [ ] All links are functional
- [ ] Website works on mobile devices

---

## 🌐 Netlify Deployment (Recommended)

### Step 1: Prepare Your Files
1. Create a ZIP file of your entire project folder
2. Or use Git repository (if you have one)

### Step 2: Deploy to Netlify

#### Method A: Drag & Drop (Easiest)
1. Go to [netlify.com](https://netlify.com)
2. Sign up/Login with your email or GitHub account
3. Drag and drop your project folder or ZIP file to the deploy area
4. Wait for deployment (usually 30-60 seconds)
5. Your site is live! Netlify will provide a random URL

#### Method B: Git Integration
1. Push your code to GitHub/GitLab/Bitbucket
2. Connect your repository to Netlify
3. Netlify will auto-deploy on every push

### Step 3: Custom Domain (Optional)
1. In Netlify dashboard, go to "Domain settings"
2. Click "Add custom domain"
3. Enter your domain (e.g., `mrsptta.com`)
4. Follow DNS instructions provided by Netlify

### Step 4: Enable Forms (Important)
1. In your `index.html`, add `netlify` attribute to the form:
   ```html
   <form id="registration-form" netlify>
   ```
2. Deploy again
3. Forms will be automatically handled by Netlify

**Netlify Advantages:**
- ✅ Free hosting
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Form handling
- ✅ Custom domains
- ✅ Easy deployment

---

## 📚 GitHub Pages Deployment

### Step 1: Create GitHub Repository
1. Go to [github.com](https://github.com)
2. Create a new repository named `mrsptta-website`
3. Make it public (required for free hosting)

### Step 2: Upload Your Files
```bash
# If you have Git installed
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/mrsptta-website.git
git push -u origin main

# Or upload files directly through GitHub web interface
```

### Step 3: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click "Settings" tab
3. Scroll down to "Pages" section
4. Under "Source", select "Deploy from a branch"
5. Choose "main" branch and "/ (root)" folder
6. Click "Save"

### Step 4: Access Your Site
- Your site will be available at: `https://yourusername.github.io/mrsptta-website`
- It may take a few minutes to become active

**GitHub Pages Advantages:**
- ✅ Completely free
- ✅ Version control
- ✅ Easy updates
- ✅ Reliable hosting

---

## ⚡ Vercel Deployment

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Deploy
```bash
# Navigate to your project directory
cd mrsptta-website

# Deploy
vercel

# Follow the prompts:
# - Link to existing project? No
# - Project name: mrsptta-website
# - Directory: ./
```

### Step 3: Custom Domain (Optional)
1. In Vercel dashboard, go to "Settings" → "Domains"
2. Add your custom domain
3. Update DNS records as instructed

**Vercel Advantages:**
- ✅ Extremely fast
- ✅ Automatic HTTPS
- ✅ Global edge network
- ✅ Easy custom domains
- ✅ Great developer experience

---

## 🏢 Traditional Web Hosting

### Step 1: Choose a Hosting Provider
Popular options:
- **Shared Hosting**: Hostinger, Bluehost, SiteGround
- **VPS**: DigitalOcean, Linode, Vultr
- **Cloud**: AWS, Google Cloud, Azure

### Step 2: Upload Files
1. **Using FTP/SFTP:**
   ```bash
   # Using FileZilla or similar FTP client
   Host: your-domain.com
   Username: your-ftp-username
   Password: your-ftp-password
   Port: 21 (FTP) or 22 (SFTP)
   ```

2. **Using cPanel File Manager:**
   - Login to cPanel
   - Open File Manager
   - Navigate to `public_html` folder
   - Upload all files

### Step 3: Configure Domain
1. Point your domain to hosting provider's nameservers
2. Wait for DNS propagation (24-48 hours)

---

## 🔧 Post-Deployment Configuration

### 1. Google Maps Integration
To enable the map functionality:

1. **Get Google Maps API Key:**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project
   - Enable "Maps JavaScript API"
   - Create credentials (API key)

2. **Add API Key to Website:**
   ```html
   <!-- Add this before closing </body> tag in index.html -->
   <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY"></script>
   ```

### 2. Contact Form Setup
For real form processing:

#### Option A: Netlify Forms (Recommended)
```html
<form id="registration-form" netlify>
  <!-- Your form fields -->
</form>
```

#### Option B: EmailJS
1. Sign up at [emailjs.com](https://emailjs.com)
2. Add EmailJS script to your HTML
3. Configure form to send emails

#### Option C: Custom Backend
- Set up a server (Node.js, PHP, Python)
- Handle form submissions
- Send emails or store in database

### 3. Analytics Setup
Add Google Analytics:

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

### 4. SSL Certificate
- **Netlify/Vercel**: Automatic HTTPS
- **GitHub Pages**: Automatic HTTPS
- **Traditional Hosting**: Enable SSL through hosting provider

---

## 🧪 Testing Your Deployment

### 1. Functionality Testing
- [ ] All pages load correctly
- [ ] Navigation works
- [ ] Contact form submits
- [ ] Gallery filters work
- [ ] Mobile responsiveness
- [ ] All links are functional

### 2. Performance Testing
- [ ] Page load speed
- [ ] Image optimization
- [ ] Mobile performance
- [ ] Cross-browser compatibility

### 3. SEO Testing
- [ ] Meta tags are present
- [ ] Page titles are correct
- [ ] Alt text for images
- [ ] Structured data (if applicable)

---

## 🔄 Updating Your Website

### For Netlify/GitHub Pages/Vercel:
1. Make changes to your files
2. Push to Git repository
3. Deployment happens automatically

### For Traditional Hosting:
1. Upload updated files via FTP
2. Or use hosting provider's file manager

---

## 🆘 Troubleshooting

### Common Issues:

1. **Images Not Loading**
   - Check file paths
   - Ensure images are uploaded
   - Verify file permissions

2. **CSS/JS Not Working**
   - Check file paths in HTML
   - Verify files are uploaded
   - Check browser console for errors

3. **Contact Form Not Working**
   - Verify form configuration
   - Check for JavaScript errors
   - Test form submission

4. **Mobile Issues**
   - Test on actual devices
   - Check viewport meta tag
   - Verify responsive CSS

### Getting Help:
- Check browser console for errors
- Test on different browsers
- Verify all files are uploaded
- Contact hosting provider support

---

## 📞 Support Contacts

### Technical Support:
- **Email**: info@mrsptta.com
- **Phone**: +91 98765 43210

### Hosting Support:
- **Netlify**: [support.netlify.com](https://support.netlify.com)
- **GitHub**: [github.com/support](https://github.com/support)
- **Vercel**: [vercel.com/support](https://vercel.com/support)

---

## 🎯 Next Steps

After successful deployment:

1. **Set up monitoring** (Google Analytics, Uptime Robot)
2. **Configure backups** (if using traditional hosting)
3. **Set up email** (Google Workspace, Zoho)
4. **Create social media accounts** for the academy
5. **Submit to search engines** (Google Search Console, Bing Webmaster Tools)

---

**Congratulations! Your MRSP Table Tennis Academy website is now live! 🎉**

*For any questions or issues, refer to the troubleshooting section or contact the support team.* 