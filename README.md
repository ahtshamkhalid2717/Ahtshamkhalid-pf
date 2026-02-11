# 🛡️ Ahtsham Khalid - Professional Portfolio

A modern, responsive portfolio website showcasing expertise in **Cybersecurity**, **SOC Operations**, **AI/ML Engineering**, and **Security Automation**.

![Portfolio Preview](assets/images/profile-placeholder.svg)

## 🌟 Features

- **Modern & Responsive Design**: Optimized for all devices (desktop, tablet, mobile)
- **Professional Sections**:
  - Hero section with dynamic typing effect
  - About Me with professional summary
  - Technical Skills categorized by domain
  - Professional Experience timeline
  - Featured Projects with detailed descriptions
  - Certifications & Awards
  - Contact section with form
- **Interactive Elements**:
  - Smooth scrolling navigation
  - Animated elements on scroll
  - Hover effects and transitions
  - Mobile-friendly hamburger menu
  - Back-to-top button
- **SEO Optimized**:
  - Meta tags for search engines
  - Open Graph tags for social sharing
  - Structured data (Schema.org)
- **Performance Optimized**:
  - Lazy loading for images
  - Debounced scroll handlers
  - Minimal dependencies

## 🚀 Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Styling**: Custom CSS with CSS Variables
- **Icons**: Font Awesome 6.4.0
- **Graphics**: SVG for scalable, lightweight images
- **Deployment**: GitHub Pages compatible

## 📁 Project Structure

```
port/
├── index.html              # Main HTML file (all-in-one page)
├── AhtshamkhalidCV.pdf    # Your CV/Resume
├── css/
│   └── styles.css         # Complete stylesheet
├── js/
│   └── script.js          # Interactive functionality
├── assets/
│   ├── images/
│   │   ├── profile-placeholder.svg
│   │   ├── project-threat-analysis.svg
│   │   ├── project-proto-reveal.svg
│   │   └── project-ransomware.svg
│   └── icons/
└── README.md
```

## 🎨 Color Scheme

The portfolio uses a modern cybersecurity-themed color palette:

- **Primary**: `#0066cc` (Professional Blue)
- **Secondary**: `#00d4ff` (Cyber Cyan)
- **Accent**: `#ff6b35` (Alert Orange)
- **Dark Background**: `#0a0e27` (Deep Space)
- **Light Background**: `#1a1f3a` (Midnight Blue)

## 🛠️ Setup & Installation

### Option 1: Direct Deployment to GitHub Pages

1. **Create a GitHub Repository**
   ```bash
   # Navigate to your project folder
   cd "C:\Users\ahtshamkhalid\Documents\port"
   
   # Initialize git repository
   git init
   
   # Add all files
   git add .
   
   # Commit
   git commit -m "Initial commit: Professional portfolio website"
   ```

2. **Create Repository on GitHub**
   - Go to [GitHub.com](https://github.com)
   - Click "New Repository"
   - Name it: `ahtshamkhalid.github.io` (for user site) OR `portfolio` (for project site)
   - Don't initialize with README (you already have one)
   - Click "Create Repository"

3. **Push to GitHub**
   ```bash
   # Add remote repository (replace USERNAME with your GitHub username)
   git remote add origin https://github.com/USERNAME/portfolio.git
   
   # Push to main branch
   git branch -M main
   git push -u origin main
   ```

4. **Enable GitHub Pages**
   - Go to repository Settings
   - Navigate to "Pages" section
   - Under "Source", select "main" branch
   - Click "Save"
   - Your site will be live at: `https://USERNAME.github.io/portfolio/`

### Option 2: Local Development

1. **Open the project**
   ```bash
   cd "C:\Users\ahtshamkhalid\Documents\port"
   ```

2. **Start a local server** (choose one method):

   **Using Python:**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Visit: http://localhost:8000
   ```

   **Using Node.js (if installed):**
   ```bash
   npx http-server -p 8000
   ```

   **Using VS Code:**
   - Install "Live Server" extension
   - Right-click on `index.html`
   - Select "Open with Live Server"

## ✏️ Customization Guide

### Update Personal Information

1. **Contact Details** (in `index.html`):
   - Update email, phone, location in contact section
   - Update LinkedIn and GitHub URLs
   - Update metadata in `<head>` section

2. **Profile Image**:
   - Replace `assets/images/profile-placeholder.svg` with your photo
   - Recommended size: 400x400px
   - Supported formats: JPG, PNG, SVG

3. **Projects**:
   - Add/edit project descriptions in the Projects section
   - Update project images in `assets/images/`
   - Add GitHub links or live demo links

4. **CV/Resume**:
   - Replace `AhtshamkhalidCV.pdf` with your updated CV
   - Keep the same filename OR update the link in HTML

### Modify Colors

Edit CSS variables in `css/styles.css`:

```css
:root {
    --primary-color: #0066cc;
    --secondary-color: #00d4ff;
    --accent-color: #ff6b35;
    /* ... modify other colors */
}
```

### Add New Sections

1. Add HTML structure in `index.html`
2. Add corresponding styles in `css/styles.css`
3. Update navigation menu with new link
4. Add scroll functionality in `js/script.js`

## 🔧 Maintenance

### Update Content

1. **Experience**: Add new roles in the timeline section
2. **Certifications**: Update the certifications list
3. **Projects**: Add new projects to the projects grid
4. **Skills**: Add new technologies to skill categories

### Update Dependencies

The portfolio uses CDN links for Font Awesome. To update:

```html
<!-- In index.html, update the Font Awesome version -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
```

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 SEO Best Practices

The portfolio includes:

- ✅ Semantic HTML5 elements
- ✅ Meta descriptions and keywords
- ✅ Open Graph tags for social sharing
- ✅ Structured data (Schema.org Person)
- ✅ Descriptive alt text for images
- ✅ Fast loading times
- ✅ Mobile-responsive design

## 🚀 Performance Optimization

- Minified CSS and JavaScript (can be further optimized)
- Lazy loading for images
- SVG graphics for scalability
- Optimized animations using CSS transforms
- Debounced scroll events

## 📈 Analytics (Optional)

To add Google Analytics:

1. Get your Google Analytics tracking ID
2. Add before closing `</head>` tag in `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

## 🔒 Security Features

- No external dependencies (except Font Awesome CDN)
- No backend required (static site)
- No sensitive data stored
- HTTPS enforced on GitHub Pages

## 📝 License

This portfolio is open source and available for personal use. Feel free to fork and customize for your own portfolio.

## 👨‍💻 Author

**Ahtsham Khalid**
- Email: [ahtsham.khalid.027@gmail.com](mailto:ahtsham.khalid.027@gmail.com)
- LinkedIn: [linkedin.com/in/ahtsham-khalid-377376268](https://www.linkedin.com/in/ahtsham-khalid-377376268/)
- GitHub: [github.com/ahtshamkhalid](https://github.com/ahtshamkhalid)
- Location: Rawalpindi, Pakistan

## 🙏 Acknowledgments

- Font Awesome for icons
- GitHub Pages for free hosting
- CSS Gradients and modern web standards

## 📞 Support

If you have questions or need help with customization:
- Open an issue on GitHub
- Email me directly
- Connect on LinkedIn

---

**Built with ❤️ and ☕ | Securing the Digital World, One Line of Code at a Time**

## 🎓 Educational Background

- **Bachelor of Cyber Security** - Air University, Islamabad (2021-2025)
- **Intermediate (ICS)** - APS Askri-14 Rawalpindi (2019-2021)

## 🏆 Notable Achievements

- 🥇 Regional Finalist - Ignite Digital Pakistan Hackathon (2023)
- 📜 Appreciation Certificate - Air University AUCSS (Feb 2023)

## 📊 Project Highlights

### 1. Threat Analysis Tool for SIEM Logs
- Automated threat detection from SIEM logs
- IP geolocation and threat severity assessment
- Top 10 suspicious IPs ranking

### 2. Proto Reveal Tool
- Firmware binary analysis
- Protocol prediction and vulnerability detection
- Hardware communication pattern identification

### 3. Ransomware Detection Tool
- ML-based ransomware classification
- Explainable AI (XAI) integration
- Adaptive learning capabilities

---

## 🔄 Version History

- **v1.0.0** (Feb 2026) - Initial release
  - Complete portfolio website
  - All sections implemented
  - Responsive design
  - SEO optimized

---

## 📦 Deployment Checklist

Before deploying to production:

- [ ] Update all personal information
- [ ] Replace placeholder images with real ones
- [ ] Test on multiple devices and browsers
- [ ] Verify all links work correctly
- [ ] Check CV/Resume is up to date
- [ ] Test contact form functionality
- [ ] Review SEO tags and metadata
- [ ] Enable HTTPS on hosting
- [ ] Test loading speed
- [ ] Validate HTML and CSS

---

**⭐ If you found this helpful, please give it a star on GitHub!**
