# 🚀 QUICK START GUIDE - Student Buddy Extension

## 5-Minute Setup

### 1️⃣ Get Your API Key (2 minutes)

**Choose ONE option:**

**Option A: OpenAI (Easiest)**
- Visit: https://platform.openai.com/account/api-keys
- Click "Create new secret key"
- Copy the key (starts with `sk-`)

**Option B: Google Gemini**
- Visit: https://makersuite.google.com/app/apikey
- Click "Create API key"
- Copy the key

**Option C: Anthropic Claude**
- Visit: https://console.anthropic.com/
- Create new API key
- Copy the key (starts with `sk-ant-`)

### 2️⃣ Configure Extension (1 minute)

1. Open `api.js` in any text editor
2. Find this line (about line 15):
   ```javascript
   const API_KEY = 'REPLACE_WITH_YOUR_API_KEY';
   ```
3. Replace with your actual key:
   ```javascript
   const API_KEY = 'sk-abc123xyz...';  // Your actual key
   ```

4. Find this line (about line 20):
   ```javascript
   const PROVIDER = 'openai';
   ```
5. Change to your provider: `'openai'`, `'gemini'`, or `'anthropic'`

6. **IMPORTANT**: Don't commit these changes! Add `api.js` to `.gitignore` if sharing code.

### 3️⃣ Load in Chrome (2 minutes)

1. Open Chrome
2. Go to: `chrome://extensions/`
3. Toggle **"Developer mode"** (top-right corner)
4. Click **"Load unpacked"**
5. Select the `student-buddy-extension` folder
6. Done! 🎉 Icon appears in toolbar

### 4️⃣ Test It!

1. Visit: https://leetcode.com/problems/two-sum/
2. Click **Student Buddy** extension icon
3. Click **"Hint 1"** button
4. Wait 1-2 seconds for hint to appear
5. See your hint count increment!

---

## File Summary

| File | Purpose | Edit? |
|------|---------|-------|
| `manifest.json` | Extension config | ❌ No |
| `popup.html` | UI layout | ✅ Yes (customize) |
| `popup.js` | UI logic | ❌ No |
| `styles.css` | Styling | ✅ Yes (colors, fonts) |
| `content.js` | Problem detection | ✅ Yes (add sites) |
| `background.js` | Service worker | ❌ No |
| `api.js` | **API KEY HERE** ⭐ | ✅ **Yes (KEY + PROVIDER)** |
| `prompts.js` | Hint templates | ✅ Yes (customize) |
| `utils.js` | Helper functions | ❌ No |
| `README.md` | Full documentation | ℹ️ Reference |
| `.gitignore` | Git ignore rules | ✅ Yes (if repo) |
| `package.json` | Project metadata | ❌ No |
| `icons/` | Extension icons | ✅ Yes (replace) |

---

## Troubleshooting

### ❌ "API key not configured"
→ Check you replaced the placeholder in `api.js`

### ❌ Icon doesn't show
→ Go to `chrome://extensions/`, toggle off/on, reload page

### ❌ Content script error
→ Reload the LeetCode page (Ctrl+R)

### ❌ Hint not generating
→ Check your API key has credits/balance
→ Open DevTools (F12) → Console, look for errors

### ❌ Problem title not detected
→ You might be on an unsupported site
→ Currently supports: LeetCode, GFG, Coding Ninjas

---

## Customize Hints

### Change Hint Level 1 Template

In `prompts.js`, find:
```javascript
level1: `You are a DSA mentor...`
```

Edit the template text to your preference!

### Add Support for More Sites

In `content.js`, add a new function:
```javascript
function isCoolSite() {
  return window.location.hostname.includes('coolsite.com');
}
```

Then add to `manifest.json`:
```json
"host_permissions": [
  "https://coolsite.com/*"
]
```

---

## Advanced Configuration

### Use Environment Variables (More Secure)

1. Create `config.js`:
```javascript
// config.js (ADD TO .gitignore!)
const CONFIG = {
  API_KEY: 'sk-your-actual-key-here',
  PROVIDER: 'openai'
};
```

2. In `api.js`, replace lines 15-20 with:
```javascript
// Load from config.js
// const API_KEY = CONFIG.API_KEY;
// const PROVIDER = CONFIG.PROVIDER;
```

3. Add `config.js` to `.gitignore`

### Adjust Rate Limiting

In `background.js`, change:
```javascript
const RATE_LIMIT_MS = 2000;  // Change to 1000, 3000, etc.
```

### Customize UI Colors

In `styles.css`, find:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

Change the hex colors (#667eea, #764ba2) to your preference!

---

## How to Update in the Future

1. Edit any file
2. Save
3. Go to `chrome://extensions/`
4. Find "Student Buddy"
5. Click refresh icon 🔄
6. Changes apply immediately!

---

## Need More Help?

👉 **Full documentation**: See `README.md`

👉 **Debug logs**: Press F12 → Console, look for `[Content]`, `[API]`, `[Popup]` prefixes

👉 **Code comments**: Search for `TODO:` to see improvement suggestions

---

## Safety Checklist

- ✅ API key is in `.gitignore` (not committed)
- ✅ No personal data is logged
- ✅ Problem text only sent to LLM (not your code)
- ✅ Hints are conceptual only (unless you toggle "Request Code")
- ✅ No data stored on external servers

---

**Ready? Open Chrome and start learning! 🎓**
