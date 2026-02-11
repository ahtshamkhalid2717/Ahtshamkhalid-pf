# Deployment Instructions

## Quick Start for GitHub Pages

### 1. Initialize Git Repository
```bash
cd "C:\Users\ahtshamkhalid\Documents\port"
git init
git add .
git commit -m "Initial commit: Professional portfolio website"
```

### 2. Create GitHub Repository
- Go to https://github.com/new
- Repository name: `portfolio` or `your-username.github.io`
- Make it Public
- Don't initialize with README
- Click "Create repository"

### 3. Push to GitHub
```bash
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

### 4. Enable GitHub Pages
- Go to your repository on GitHub
- Click "Settings" tab
- Scroll to "Pages" section (left sidebar)
- Under "Source": Select "main" branch
- Click "Save"
- Wait 1-2 minutes
- Your site will be live at: `https://YOUR-USERNAME.github.io/portfolio/`

## Alternative: Using GitHub Desktop

1. Download GitHub Desktop from https://desktop.github.com/
2. Open GitHub Desktop
3. Click "Add" > "Add Existing Repository"
4. Browse to: `C:\Users\ahtshamkhalid\Documents\port`
5. Click "Publish repository" button
6. Uncheck "Keep this code private"
7. Click "Publish Repository"
8. Follow step 4 above to enable GitHub Pages

## Troubleshooting

### Site not loading?
- Wait 2-5 minutes after enabling GitHub Pages
- Check repository is Public
- Verify files are in root directory (not in a subfolder)
- Check GitHub Pages section shows green "Your site is live" message

### Images not showing?
- Check file paths are relative (start with `assets/` not `/assets/`)
- Verify images are committed to repository
- Check case sensitivity in file names

### Need help?
Email: ahtsham.khalid.027@gmail.com

---

## Test Locally First

Before deploying, test locally:

```bash
# Using Python
python -m http.server 8000

# Visit: http://localhost:8000
```

---

Good luck! 🚀
