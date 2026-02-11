# 🎯 COMMANDS CHEAT SHEET

Quick reference for all commands you need.

## 📁 NAVIGATION

```bash
# Go to project folder
cd "C:\Users\ahtshamkhalid\Documents\port"

# List all files
Get-ChildItem

# List with details
Get-ChildItem -Recurse
```

## 🧪 TESTING LOCALLY

### Option 1: Python (Recommended)
```bash
# Navigate to project
cd "C:\Users\ahtshamkhalid\Documents\port"

# Start server
python -m http.server 8000

# Visit in browser: http://localhost:8000

# Stop server: Ctrl+C
```

### Option 2: Python (Alternative)
```bash
py -m http.server 8000
```

### Option 3: VS Code Live Server
```
1. Install "Live Server" extension in VS Code
2. Right-click index.html
3. Select "Open with Live Server"
```

## 🔧 GIT COMMANDS

### First Time Setup
```bash
# Navigate to project
cd "C:\Users\ahtshamkhalid\Documents\port"

# Initialize git
git init

# Check status
git status

# Add all files
git add .

# Commit
git commit -m "Initial commit: Professional portfolio website"

# Set branch to main
git branch -M main
```

### Connect to GitHub
```bash
# Add remote (replace USERNAME with your GitHub username)
git remote add origin https://github.com/USERNAME/portfolio.git

# Verify remote
git remote -v

# Push to GitHub
git push -u origin main
```

### Future Updates
```bash
# Check what changed
git status

# Add changes
git add .

# Commit with message
git commit -m "Update: Description of changes"

# Push to GitHub
git push
```

## 📝 EDITING FILES

### Open in VS Code
```bash
# Open entire project
code .

# Open specific file
code index.html
code css/styles.css
code js/script.js
```

### Open in Notepad
```bash
notepad index.html
```

## 🖼️ IMAGE MANAGEMENT

### Replace Profile Image
```bash
# Copy new image to assets/images/
Copy-Item "path\to\your\photo.jpg" "assets\images\profile-photo.jpg"

# Then update index.html line 88 to:
# <img src="assets/images/profile-photo.jpg" alt="Ahtsham Khalid">
```

### Add New Project Image
```bash
# Copy image
Copy-Item "path\to\project-screenshot.png" "assets\images\project-new.png"

# Reference in HTML:
# <img src="assets/images/project-new.png" alt="Project Name">
```

## 🔍 SEARCH & REPLACE

### Find text in files
```bash
# Search for text in all files
Get-ChildItem -Recurse -Include *.html,*.css,*.js | Select-String "search-term"

# Search in specific file
Select-String "search-term" index.html
```

## 📦 BACKUP

### Create Backup
```bash
# Go up one level
cd ..

# Copy entire folder
Copy-Item -Recurse "port" "port-backup-$(Get-Date -Format 'yyyy-MM-dd')"
```

### Restore from Backup
```bash
# Copy backup back
Copy-Item -Recurse "port-backup-2026-02-11" "port-restored"
```

## 🚀 DEPLOYMENT

### GitHub Pages Setup
```bash
# 1. Initialize and commit (if not done)
git init
git add .
git commit -m "Initial commit"

# 2. Create repo on GitHub, then:
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git branch -M main
git push -u origin main

# 3. Go to GitHub repo Settings > Pages
# 4. Select "main" branch as source
# 5. Wait 2 minutes
# 6. Visit: https://YOUR-USERNAME.github.io/portfolio/
```

## 🔄 UPDATE LIVE SITE

```bash
# After making changes locally:
git add .
git commit -m "Update: description of changes"
git push

# GitHub Pages will auto-update in 1-2 minutes
```

## 📊 VIEW SITE STATS

### File Sizes
```bash
Get-ChildItem -Recurse -File | Select-Object Name, Length | Sort-Object Length -Descending
```

### Count Lines of Code
```bash
# Count lines in HTML
(Get-Content index.html).Count

# Count lines in CSS
(Get-Content css\styles.css).Count

# Count lines in JS
(Get-Content js\script.js).Count
```

## 🔧 TROUBLESHOOTING

### Git Issues
```bash
# Reset to last commit (CAREFUL!)
git reset --hard HEAD

# Remove all changes
git clean -fd

# Check git configuration
git config --list

# Set username and email
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Server Issues
```bash
# Kill process on port 8000 (if stuck)
Get-Process -Name python | Stop-Process -Force

# Try different port
python -m http.server 8080
```

### File Issues
```bash
# Check if file exists
Test-Path "index.html"

# View file content
Get-Content "index.html" | Select-Object -First 20

# Check file encoding
Get-Content "index.html" -Encoding UTF8
```

## 📱 MOBILE TESTING

### Chrome DevTools
```
1. Open Chrome
2. Press F12
3. Click "Toggle Device Toolbar" (Ctrl+Shift+M)
4. Select device (iPhone, iPad, etc.)
5. Test responsiveness
```

### Browser Testing
```
Desktop Chrome:  chrome.exe http://localhost:8000
Desktop Firefox: firefox.exe http://localhost:8000
Desktop Edge:    msedge.exe http://localhost:8000
```

## 🎨 CUSTOMIZATION QUICK COMMANDS

### Change Colors (edit CSS)
```bash
code css\styles.css
# Edit lines 10-18 (CSS variables)
```

### Update Contact Info (edit HTML)
```bash
code index.html
# Search for "ahtsham.khalid.027@gmail.com" and update
# Search for "+92 355 8366306" and update
```

### Add New Project (edit HTML)
```bash
code index.html
# Find line ~445 (Projects section)
# Copy project-card div
# Paste and modify
```

## 📋 USEFUL WINDOWS COMMANDS

```bash
# Open folder in File Explorer
explorer .

# Open website in default browser
start http://localhost:8000

# Copy file
Copy-Item source.txt destination.txt

# Move file
Move-Item source.txt destination.txt

# Delete file
Remove-Item filename.txt

# Create directory
New-Item -ItemType Directory -Path "newfolder"

# Find files by name
Get-ChildItem -Recurse -Filter "*.html"
```

## 🔐 GITHUB AUTHENTICATION

### Using Personal Access Token
```bash
# When prompted for password, use PAT instead
# Generate PAT: GitHub Settings > Developer Settings > Personal Access Tokens

# Or configure credential helper
git config --global credential.helper wincred
```

## 📊 ANALYTICS (Optional)

### Add Google Analytics
```bash
# 1. Get tracking ID from analytics.google.com
# 2. Edit index.html
# 3. Add before </head>:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

## 🎯 QUICK DEPLOYMENT TEST

```bash
# Complete test before deployment:
cd "C:\Users\ahtshamkhalid\Documents\port"
python -m http.server 8000
# Visit http://localhost:8000
# Test all links, buttons, and sections
# Press Ctrl+C to stop server
```

## 📝 NOTES

Add your custom commands here:

_______________________________________________________

_______________________________________________________

_______________________________________________________

---

## 🆘 EMERGENCY COMMANDS

### Site is broken?
```bash
# Restore from backup
Copy-Item -Recurse "port-backup-DATE" "port-restored"

# Or reset git
git reset --hard HEAD~1
```

### GitHub Pages not updating?
```bash
# Force push
git push --force origin main

# Or clear cache and redeploy
```

---

**Keep this file handy for quick reference! 📌**

*Last updated: February 11, 2026*
