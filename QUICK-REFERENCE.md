# Quick Reference Guide

## 📂 File Structure Overview

```
port/
├── index.html              # Main website (all sections in one page)
├── AhtshamkhalidCV.pdf    # Your resume PDF
├── README.md              # Full documentation
├── DEPLOYMENT.md          # Deployment instructions
├── .gitignore             # Git ignore rules
├── manifest.json          # PWA manifest
├── sw.js                  # Service worker for offline support
│
├── css/
│   └── styles.css         # All styling (responsive, animations, themes)
│
├── js/
│   └── script.js          # All interactivity (navigation, animations, forms)
│
└── assets/
    ├── images/
    │   ├── profile-placeholder.svg        # Hero section profile image
    │   ├── project-threat-analysis.svg    # Project 1 thumbnail
    │   ├── project-proto-reveal.svg       # Project 2 thumbnail
    │   └── project-ransomware.svg         # Project 3 thumbnail
    └── icons/                             # (Empty - for future icons)
```

## 🎯 Key Sections in index.html

1. **Hero Section** (`#home`) - First impression with CTA buttons
2. **About Section** (`#about`) - Professional summary and highlights
3. **Skills Section** (`#skills`) - Technical skills by category
4. **Experience Section** (`#experience`) - Work history timeline
5. **Projects Section** (`#projects`) - Featured projects with details
6. **Certifications Section** (`#certifications`) - Certs, awards, education
7. **Contact Section** (`#contact`) - Contact form and information

## ✏️ Quick Edits

### Update Your Profile Picture
Replace: `assets/images/profile-placeholder.svg`
- Use 400x400px image (JPG, PNG, or SVG)
- Keep same filename OR update line 88 in index.html

### Update Contact Information
Edit these sections in `index.html`:
- Line 87-94: Hero social links
- Line 524-569: Contact section details
- Line 577-620: Footer links

### Add New Project
1. Find Projects section (~line 445)
2. Copy a `<div class="project-card">...</div>` block
3. Update title, description, tags, and image
4. Add project image to `assets/images/`

### Change Colors
Edit `css/styles.css` lines 10-18:
```css
:root {
    --primary-color: #0066cc;    /* Main blue */
    --secondary-color: #00d4ff;  /* Cyan */
    --accent-color: #ff6b35;     /* Orange */
}
```

## 🚀 Deploy to GitHub Pages

```bash
# 1. Initialize and commit
git init
git add .
git commit -m "Initial commit"

# 2. Create repo on GitHub, then:
git remote add origin https://github.com/USERNAME/portfolio.git
git push -u origin main

# 3. Enable Pages in repo Settings > Pages > Source: main branch
```

Your site: `https://USERNAME.github.io/portfolio/`

## 🧪 Test Locally

```bash
# Navigate to folder
cd "C:\Users\ahtshamkhalid\Documents\port"

# Start server
python -m http.server 8000

# Open: http://localhost:8000
```

## 📱 Responsive Breakpoints

- Desktop: > 992px (full layout)
- Tablet: 768px - 992px (2-column)
- Mobile: < 768px (single column, hamburger menu)

## 🎨 CSS Classes Used

- `.btn-primary` - Main CTA buttons (blue gradient)
- `.btn-secondary` - Secondary buttons (outlined)
- `.skill-tag` - Skill badges
- `.project-card` - Project containers
- `.timeline-item` - Experience entries
- `.contact-item` - Contact info blocks

## 📞 Support

Need help? Email: ahtsham.khalid.027@gmail.com

---

**Pro Tips:**
- Use Ctrl+F to search in HTML/CSS files
- Test on mobile using browser DevTools (F12)
- Commit often to Git
- Keep backups before major changes

---

## 🔗 Important Links to Update

Before deploying, update these in `index.html`:

- [ ] Line 19: LinkedIn URL
- [ ] Line 26: Email address
- [ ] Line 87-94: Social media links in hero
- [ ] Line 119: CV download link
- [ ] Line 524-569: Contact information
- [ ] Line 577: Footer social links

---

✅ **All files are ready for deployment!**
