# 🚀 PUSH TO GITHUB - Windows PowerShell Script
# Copy-paste commands to push your Student Buddy Extension to GitHub

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "STEP 1: Create GitHub Repository" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Go to: https://github.com/new" -ForegroundColor Yellow
Write-Host "2. Repository name: student-buddy-extension" -ForegroundColor Yellow
Write-Host "3. Description: Your personal DSA mentor on LeetCode" -ForegroundColor Yellow
Write-Host "4. Visibility: PUBLIC" -ForegroundColor Yellow
Write-Host "5. DO NOT initialize with README" -ForegroundColor Yellow
Write-Host "6. Click CREATE REPOSITORY" -ForegroundColor Yellow
Write-Host ""
Write-Host "7. COPY your repository URL (looks like):" -ForegroundColor Yellow
Write-Host "   https://github.com/YOUR_USERNAME/student-buddy-extension.git" -ForegroundColor Green
Write-Host ""
Read-Host "Press Enter when you've copied your repository URL"

Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "STEP 2: Enter Your Repository URL" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
$REPO_URL = Read-Host "Paste your GitHub repository URL"

Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "STEP 3: Initialize Git & Push" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan

# Initialize git
Write-Host "🔧 Initializing git repository..." -ForegroundColor Yellow
git init

# Add all files
Write-Host "📁 Adding all files..." -ForegroundColor Yellow
git add .

# Create initial commit
Write-Host "💾 Creating initial commit..." -ForegroundColor Yellow
$commit_message = @"
Initial commit: Student Buddy DSA Mentor Extension

- Manifest V3 Chrome extension
- Problem detection for LeetCode, GFG, CodeStudio
- Three-level hint system (no spoilers by default)
- Support for OpenAI, Google Gemini, and Anthropic Claude
- Local storage tracking for hints per problem
- Comprehensive documentation and testing guides
- GitHub Actions for security checks
- MIT License included
"@

git commit -m $commit_message

# Set remote
Write-Host "🔗 Connecting to GitHub..." -ForegroundColor Yellow
git remote add origin $REPO_URL

# Rename branch to main
Write-Host "📋 Setting up main branch..." -ForegroundColor Yellow
git branch -M main

# Push to GitHub
Write-Host "🚀 Pushing to GitHub..." -ForegroundColor Yellow
git push -u origin main

Write-Host ""
Write-Host "✅ SUCCESS! Your project has been pushed to GitHub!" -ForegroundColor Green
Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "STEP 4: Verify on GitHub" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Visit your repository:" -ForegroundColor Yellow
Write-Host $REPO_URL -ForegroundColor Green
Write-Host ""
Write-Host "Check that:" -ForegroundColor Yellow
Write-Host "  ✅ All files are there" -ForegroundColor Green
Write-Host "  ✅ README.md displays" -ForegroundColor Green
Write-Host "  ✅ No API keys visible" -ForegroundColor Green
Write-Host "  ✅ LICENSE is present" -ForegroundColor Green
Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "STEP 5: Add GitHub Topics (Optional)" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Go to your repository settings" -ForegroundColor Yellow
Write-Host "2. Scroll down to 'Topics'" -ForegroundColor Yellow
Write-Host "3. Add these topics:" -ForegroundColor Yellow
Write-Host "   - chrome-extension" -ForegroundColor Green
Write-Host "   - dsa" -ForegroundColor Green
Write-Host "   - leetcode" -ForegroundColor Green
Write-Host "   - ai" -ForegroundColor Green
Write-Host "   - education" -ForegroundColor Green
Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "🎉 ALL DONE! Congratulations!" -ForegroundColor Green
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Your Student Buddy Extension is now on GitHub!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "  1. Share the link with friends" -ForegroundColor Green
Write-Host "  2. Add to your portfolio" -ForegroundColor Green
Write-Host "  3. Share on social media" -ForegroundColor Green
Write-Host "  4. Keep improving and learning!" -ForegroundColor Green
Write-Host ""
Write-Host "Happy coding! 🚀" -ForegroundColor Cyan
