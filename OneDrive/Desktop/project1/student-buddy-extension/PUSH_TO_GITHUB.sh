#!/usr/bin/env bash
# 🚀 PUSH TO GITHUB - Simple Copy-Paste Commands

# Follow these steps to push your Student Buddy Extension to GitHub

echo "=================================="
echo "STEP 1: Create GitHub Repository"
echo "=================================="
echo ""
echo "1. Go to: https://github.com/new"
echo "2. Repository name: student-buddy-extension"
echo "3. Description: Your personal DSA mentor on LeetCode"
echo "4. Visibility: PUBLIC"
echo "5. DO NOT initialize with README"
echo "6. Click CREATE REPOSITORY"
echo ""
echo "7. COPY your repository URL (looks like):"
echo "   https://github.com/YOUR_USERNAME/student-buddy-extension.git"
echo ""
read -p "Press Enter when you've copied your repository URL..."

echo ""
echo "=================================="
echo "STEP 2: Enter Your Repository URL"
echo "=================================="
read -p "Paste your GitHub repository URL: " REPO_URL

echo ""
echo "=================================="
echo "STEP 3: Initialize Git & Push"
echo "=================================="

# Navigate to project directory
cd "$(dirname "$0")"

# Initialize git
echo "🔧 Initializing git repository..."
git init

# Add all files
echo "📁 Adding all files..."
git add .

# Create initial commit
echo "💾 Creating initial commit..."
git commit -m "Initial commit: Student Buddy DSA Mentor Extension

- Manifest V3 Chrome extension
- Problem detection for LeetCode, GFG, CodeStudio
- Three-level hint system (no spoilers by default)
- Support for OpenAI, Google Gemini, and Anthropic Claude
- Local storage tracking for hints per problem
- Comprehensive documentation and testing guides
- GitHub Actions for security checks
- MIT License included"

# Set remote
echo "🔗 Connecting to GitHub..."
git remote add origin "$REPO_URL"

# Rename branch to main (if using main)
echo "📋 Setting up main branch..."
git branch -M main

# Push to GitHub
echo "🚀 Pushing to GitHub..."
git push -u origin main

echo ""
echo "✅ SUCCESS! Your project has been pushed to GitHub!"
echo ""
echo "=================================="
echo "STEP 4: Verify on GitHub"
echo "=================================="
echo ""
echo "Visit your repository:"
echo "$REPO_URL"
echo ""
echo "Check that:"
echo "  ✅ All files are there"
echo "  ✅ README.md displays"
echo "  ✅ No API keys visible"
echo "  ✅ LICENSE is present"
echo ""
echo "=================================="
echo "STEP 5: Add GitHub Topics (Optional)"
echo "=================================="
echo ""
echo "1. Go to your repository settings"
echo "2. Scroll down to 'Topics'"
echo "3. Add these topics:"
echo "   - chrome-extension"
echo "   - dsa"
echo "   - leetcode"
echo "   - ai"
echo "   - education"
echo ""
echo "=================================="
echo "🎉 ALL DONE! Congratulations!"
echo "=================================="
echo ""
echo "Your Student Buddy Extension is now on GitHub!"
echo ""
echo "Next steps:"
echo "  1. Share the link with friends"
echo "  2. Add to your portfolio"
echo "  3. Share on social media"
echo "  4. Keep improving and learning!"
echo ""
echo "Happy coding! 🚀"
