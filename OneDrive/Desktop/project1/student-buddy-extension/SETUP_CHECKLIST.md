# ✅ Setup Checklist

Complete these steps to get your Student Buddy extension running!

## 📋 Pre-Setup (Choose your LLM)

- [ ] **OpenAI** - Go to https://platform.openai.com/account/api-keys → Create API key
- [ ] **Google Gemini** - Go to https://makersuite.google.com/app/apikey → Create API key  
- [ ] **Anthropic Claude** - Go to https://console.anthropic.com/ → Create API key

**Status**: ⏳ Waiting for API key...

---

## 🔧 Step 1: Configure API Key

- [ ] Open file: `api.js`
- [ ] Find line 15: `const API_KEY = 'REPLACE_WITH_YOUR_API_KEY';`
- [ ] Replace with your actual key:
  ```javascript
  const API_KEY = 'sk-your-actual-key-here';
  ```
- [ ] Find line 20: `const PROVIDER = 'openai';`
- [ ] Change to your provider: `'openai'`, `'gemini'`, or `'anthropic'`
- [ ] Save the file

**Status**: ⏳ Configured API key...

**⚠️ Important**: 
- [ ] Do NOT commit this file to git with your real key
- [ ] Add `api.js` to `.gitignore` if sharing code

---

## 🚀 Step 2: Load Extension in Chrome

### 2a. Open Extensions Page
- [ ] Open Chrome
- [ ] Type in address bar: `chrome://extensions/`
- [ ] Press Enter

### 2b. Enable Developer Mode
- [ ] Look for toggle in **top-right corner**
- [ ] Click to enable "Developer mode"

### 2c. Load Unpacked
- [ ] Click button labeled **"Load unpacked"**
- [ ] Navigate to and select the `student-buddy-extension` folder
- [ ] Click "Select Folder"

### 2d. Verify Installation
- [ ] Look for "Student Buddy - DSA Mentor" in the extensions list
- [ ] Status should say "Enabled"
- [ ] Icon should appear in your Chrome toolbar (top-right)

**Status**: ⏳ Extension loaded...

---

## 🧪 Step 3: Test the Extension

### 3a. Navigate to a Problem
- [ ] Open Chrome
- [ ] Go to: https://leetcode.com/problems/two-sum/
- [ ] Wait for page to fully load

### 3b. Click Extension Icon
- [ ] Look for the extension icon in toolbar (top-right)
- [ ] Click it
- [ ] A popup should appear

### 3c. Verify Problem Detection
- [ ] Check popup shows:
  - [ ] **Title**: "Two Sum"
  - [ ] **Difficulty**: "Easy"
  - [ ] **Hints used**: 0
  - [ ] Three buttons: "Hint 1", "Hint 2", "Final Hint"
  - [ ] Toggle: "Request Code in Final Hint"

**If popup is empty or shows error:**
- [ ] Reload the LeetCode page (Ctrl+R)
- [ ] Click extension icon again
- [ ] Check Chrome DevTools console (F12) for errors

### 3d. Request Your First Hint
- [ ] Click **"💡 Hint 1"** button
- [ ] Watch for loading spinner
- [ ] Wait 1-2 seconds (API is generating hint)
- [ ] Hint text should appear in the popup
- [ ] Hints counter should increment to 1

**If no hint appears:**
- [ ] Check your API key is correct in `api.js`
- [ ] Verify your API key has remaining quota (check provider dashboard)
- [ ] Open DevTools (F12) → Console → Look for errors
- [ ] Check internet connection

### 3e. Try Other Hints
- [ ] Click **"💡💡 Hint 2"** button
- [ ] Verify different hint appears
- [ ] Counter increments to 2
- [ ] Click **"🚀 Final Hint"** button
- [ ] Verify hint appears
- [ ] Counter increments to 3

**Status**: ✅ Testing complete!

---

## 📚 Optional: Explore More Problems

Test on different platforms and problems:

### LeetCode (Supported ✅)
- [ ] Try another problem: https://leetcode.com/problems/reverse-string/
- [ ] Verify:
  - [ ] Problem title updates
  - [ ] Hints counter resets to 0
  - [ ] Hints work normally

### GeeksForGeeks (Supported ✅)
- [ ] Go to: https://www.geeksforgeeks.org/
- [ ] Search for a problem (e.g., "LRU Cache")
- [ ] Click extension icon
- [ ] Verify problem is detected and hints work

### Coding Ninjas (Supported ✅)
- [ ] Go to: https://www.codingninjas.com/
- [ ] Find a problem
- [ ] Click extension icon
- [ ] Verify problem is detected and hints work

---

## 🎛️ Optional: Customize Settings

### Toggle Code Requests
- [ ] In popup, find **"Request Code in Final Hint"** toggle
- [ ] Toggle **ON** to enable code in Final Hint
- [ ] Get a new Final Hint
- [ ] Verify it may include code now

### Customize Prompts
- [ ] Open file: `prompts.js`
- [ ] Find `HINT_TEMPLATES.level1`
- [ ] Edit the text to customize your hints
- [ ] Save file
- [ ] Go to `chrome://extensions/`
- [ ] Click refresh icon on Student Buddy extension
- [ ] Try getting a hint again - should use your custom template

---

## 🔍 Advanced: Debug/Verify Setup

### Check Console Logs
- [ ] Open DevTools: Press `F12`
- [ ] Go to **Console** tab
- [ ] Go to any LeetCode problem
- [ ] Click extension icon
- [ ] You should see logs like:
  ```
  [Content] Student Buddy content script loaded
  [Popup] Initializing...
  [Popup] Problem loaded: Two Sum
  ```

### Check Local Storage
- [ ] Open DevTools: Press `F12`
- [ ] Go to **Application** tab
- [ ] Left sidebar → **Local Storage** → **chrome-extension://...**
- [ ] You should see keys like:
  ```
  hints_two-sum: "3"
  allowCodeToggle: true
  ```

### Test API Directly
- [ ] Open DevTools: Press `F12`
- [ ] Go to **Console** tab
- [ ] Paste this:
  ```javascript
  getHint({
    problemTitle: 'Two Sum',
    problemText: 'Given an array of integers, return indices of two numbers that add up to target.',
    level: 1,
    allowCode: false
  }).then(r => console.log(r));
  ```
- [ ] Press Enter
- [ ] Should see hint response in 1-2 seconds

---

## 📖 Documentation to Read

### Essential
1. [ ] **README.md** - Complete guide, troubleshooting, features
2. [ ] **QUICKSTART.md** - Quick reference for setup

### Recommended
3. [ ] **TESTING.md** - Detailed testing procedures
4. [ ] **PROJECT_SUMMARY.md** - Architecture overview

### For Developers
5. [ ] Code comments in `api.js`, `prompts.js`, `content.js`
6. [ ] Search for `TODO:` comments to see improvement ideas

---

## ✨ Success Indicators

You're done when you see:

- ✅ Extension icon appears in Chrome toolbar
- ✅ Popup shows problem title when on LeetCode
- ✅ Clicking "Hint 1" shows a hint after 1-2 seconds
- ✅ Hint counter increments
- ✅ Different problems have separate counters
- ✅ Console shows `[Content]`, `[Popup]`, `[API]` logs
- ✅ No error messages in console

---

## 🆘 If Something Doesn't Work

### Problem: Extension Icon Doesn't Appear
**Solution**:
1. Go to `chrome://extensions/`
2. Find "Student Buddy"
3. Verify "Enabled" toggle is ON
4. Try clicking the toggle off/on
5. Refresh the LeetCode page (Ctrl+R)

### Problem: Popup is Empty
**Solution**:
1. Reload the LeetCode page (Ctrl+R)
2. Click extension icon again
3. Check DevTools console (F12) for errors

### Problem: "API key not configured" Error
**Solution**:
1. Open `api.js`
2. Check line 15 - is it still saying `'REPLACE_WITH_YOUR_API_KEY'`?
3. If yes, replace with your actual API key
4. Save and refresh extension (`chrome://extensions/` → refresh button)

### Problem: Hint Doesn't Appear
**Solution**:
1. Check API key in `api.js` is correct
2. Verify API key has remaining credits (check provider dashboard)
3. Check internet connection
4. Open DevTools console and look for error messages
5. Check the PROVIDER is set correctly (should be 'openai', 'gemini', or 'anthropic')

### Problem: Hints Are Slow
**Solution**: Might be normal (1-3 seconds). If longer:
1. Check internet connection
2. Check API provider's status page
3. Consider using a faster model (GPT-4 is faster than 3.5-turbo)

### Still Stuck?
1. Read `README.md` - Troubleshooting section
2. Read `TESTING.md` - Detailed test procedures
3. Check code comments (marked with `TODO:` for improvements)
4. Open DevTools and debug from there

---

## 🎉 Ready to Start Learning!

Once you've completed all steps above:

1. **Go to a LeetCode problem**
2. **Click the extension icon**
3. **Click "Hint 1" and think about it**
4. **Try to solve the problem yourself**
5. **If stuck, get "Hint 2" and think more**
6. **Still stuck? Get "Final Hint"**
7. **Learn from the approach, don't copy code**

**This is the path to real DSA mastery!** 🚀

---

## 📋 Final Checklist

Before you start learning:

- [ ] API key is configured in `api.js`
- [ ] Extension is loaded and enabled
- [ ] Extension icon appears in toolbar
- [ ] Popup shows problem title on LeetCode
- [ ] You can get hints successfully
- [ ] Hints counter increments
- [ ] No console errors

**Status**: ✅ **READY TO GO!**

---

**Happy Problem Solving!** 📚🎓

*For questions or issues, refer to README.md or TESTING.md*
