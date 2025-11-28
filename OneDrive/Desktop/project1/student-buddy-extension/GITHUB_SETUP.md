# 📤 How to Push Student Buddy to GitHub

Follow these steps to save your project to GitHub:

## Prerequisites

1. **GitHub Account**: Create one at https://github.com (free)
2. **Git Installed**: Download from https://git-scm.com/
3. **Project Ready**: Your Student Buddy extension folder is ready

---

## Step 1: Create a New Repository on GitHub

1. Go to https://github.com/new
2. Fill in:
   - **Repository name**: `student-buddy-extension`
   - **Description**: `Your personal DSA mentor on LeetCode, GFG, and CodeStudio`
   - **Visibility**: Choose **Public** (so others can learn from it)
3. **DO NOT** initialize with README (we already have one)
4. Click **"Create repository"**
5. Copy the URL (something like `https://github.com/YOUR_USERNAME/student-buddy-extension.git`)

---

## Step 2: Set Up Git in Your Project

### On Windows (PowerShell)

Open PowerShell in your project folder and run:

```powershell
# Navigate to your project
cd "c:\Users\hp\OneDrive\Desktop\project1\student-buddy-extension"

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Student Buddy DSA Mentor Extension

- Manifest V3 Chrome extension
- Problem detection for LeetCode, GFG, CodeStudio
- Three-level hint system (no spoilers by default)
- Support for OpenAI, Google Gemini, and Anthropic Claude
- Local storage tracking for hints per problem
- Comprehensive documentation and testing guides"

# Add the remote repository (replace with your GitHub URL)
git remote add origin https://github.com/YOUR_USERNAME/student-buddy-extension.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### On Mac/Linux (Terminal)

```bash
# Navigate to your project
cd ~/Desktop/project1/student-buddy-extension

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Student Buddy DSA Mentor Extension

- Manifest V3 Chrome extension
- Problem detection for LeetCode, GFG, CodeStudio
- Three-level hint system (no spoilers by default)
- Support for OpenAI, Google Gemini, and Anthropic Claude
- Local storage tracking for hints per problem
- Comprehensive documentation and testing guides"

# Add the remote repository (replace with your GitHub URL)
git remote add origin https://github.com/YOUR_USERNAME/student-buddy-extension.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Step 3: Verify on GitHub

1. Go to your repository URL: `https://github.com/YOUR_USERNAME/student-buddy-extension`
2. You should see:
   - ✅ All your code files
   - ✅ README.md displayed
   - ✅ LICENSE file visible
   - ✅ .gitignore configured

---

## ⚠️ Important: Never Push Your API Key

If you accidentally pushed your API key:

1. **Delete it immediately** from OpenAI dashboard
2. **Rotate your key** (create a new one)
3. To remove from git history:

```bash
# Remove from git history (careful with this!)
git filter-branch --tree-filter 'find . -name "api.js" -type f -exec sed -i "" "s/sk-proj-.*/REPLACE_WITH_YOUR_API_KEY/g" {} \;' -- --all

# Force push (be careful!)
git push -f origin main
```

---

## Future Commits

After the initial push, for future changes:

```bash
# Make changes to files
# Then:

git add .
git commit -m "Describe what you changed"
git push origin main
```

---

## Making It Look Professional

### Add a GitHub Badge to README

Edit README.md and add at the top:

```markdown
# Student Buddy - DSA Mentor Extension

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub stars](https://img.shields.io/github/stars/YOUR_USERNAME/student-buddy-extension?style=social)](https://github.com/YOUR_USERNAME/student-buddy-extension)
[![GitHub forks](https://img.shields.io/github/forks/YOUR_USERNAME/student-buddy-extension?style=social)](https://github.com/YOUR_USERNAME/student-buddy-extension)

...rest of README
```

---

## Useful GitHub Features

Once your repo is created:

### Add Topics (Tags)
1. Go to repository settings
2. Add topics: `chrome-extension`, `dsa`, `leetcode`, `ai`, `education`

### Enable Issues
1. Settings → Features
2. Enable "Issues" (for bug reports)

### Add a GitHub Pages Site (Optional)
1. Settings → Pages
2. Choose `main` branch and `root` folder
3. Your README becomes a website!

---

## Common Issues

| Issue | Solution |
|-------|----------|
| **Permission denied (publickey)** | Set up SSH keys: https://docs.github.com/en/authentication/connecting-to-github-with-ssh |
| **fatal: not a git repository** | Run `git init` first |
| **fatal: The current branch main has no upstream** | Run `git push -u origin main` |
| **Nothing to commit** | Make sure you `git add .` first |

---

## Next Steps

1. ✅ Push to GitHub
2. 📌 Share the repository link
3. 🌟 Get GitHub stars from friends
4. 📝 Write blog post about your extension
5. 🚀 Deploy to Chrome Web Store (future enhancement)

---

## Questions?

See GitHub's official guide: https://docs.github.com/en/getting-started

---

**Congratulations! Your Student Buddy extension is now on GitHub!** 🎉
