# Student Buddy - DSA Mentor Extension

A Chrome extension that acts as your personal Data Structures and Algorithms (DSA) mentor on coding platforms like LeetCode, GeeksForGeeks, and Coding Ninjas. Get intelligent hints without spoilers!

## 🎯 Features

- **Smart Problem Detection**: Automatically extracts problem title and description from LeetCode, GFG, and CodeStudio
- **Multi-Level Hints**: Get hints at three levels (Conceptual → Deeper → Final)
- **No Spoilers by Default**: Hints focus on concepts and approaches, not solutions
- **Code Optional**: User can toggle to request code in the final hint
- **Hint Tracking**: Remembers how many hints you've used per problem
- **Rate Limiting**: Prevents API spam with built-in rate limiting
- **Multiple LLM Support**: Works with OpenAI, Google Gemini, and Anthropic Claude

## 📁 Project Structure

```
student-buddy-extension/
├── manifest.json          # Chrome extension configuration (Manifest V3)
├── popup.html             # Popup UI (displayed when extension icon clicked)
├── popup.js               # Popup logic and event handling
├── styles.css             # UI styling (modern, mobile-friendly)
├── content.js             # Content script (runs on problem pages)
├── background.js          # Service worker (handles messages, rate limiting)
├── api.js                 # API integration (OpenAI, Gemini, Anthropic)
├── prompts.js             # Prompt templates for different hint levels
├── utils.js               # Helper functions (debounce, storage, DOM utils)
├── README.md              # This file
├── .gitignore             # Git ignore rules
├── package.json           # NPM metadata (optional, for zipping)
└── icons/                 # Extension icons
    ├── icon-16.png
    ├── icon-48.png
    └── icon-128.png
```

## 🚀 Quick Start

### Step 1: Clone or Download

```bash
# Clone the repository or download the ZIP file
# Navigate to the extension directory
cd student-buddy-extension
```

### Step 2: Get an API Key

Choose your LLM provider:

#### OpenAI (Recommended for starters)
1. Go to [OpenAI API Keys](https://platform.openai.com/account/api-keys)
2. Create a new API key
3. Copy the key (you'll add it to the extension in Step 3)

#### Google Gemini
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy the key

#### Anthropic Claude
1. Go to [Anthropic Console](https://console.anthropic.com/)
2. Create a new API key
3. Copy the key

### Step 3: Add Your API Key

**IMPORTANT: Never commit your API key to version control!**

1. Open `api.js` in a text editor
2. Find this line (around line 15):
   ```javascript
   const API_KEY = 'REPLACE_WITH_YOUR_API_KEY';
   ```
3. Replace `'REPLACE_WITH_YOUR_API_KEY'` with your actual API key:
   ```javascript
   const API_KEY = 'sk-abc123...'; // for OpenAI
   ```
4. Find this line (around line 20):
   ```javascript
   const PROVIDER = 'openai';
   ```
5. Change to your chosen provider: `'openai'`, `'gemini'`, or `'anthropic'`

**Alternative (More Secure)**: Use environment variables or a separate config file (not included in git):
- Create a `config.js` file with your API key
- Add `config.js` to `.gitignore`
- Load it dynamically in the extension

### Step 4: Load Extension in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable **"Developer mode"** (toggle in top-right corner)
3. Click **"Load unpacked"**
4. Select the `student-buddy-extension` folder
5. The extension icon should appear in your toolbar!

## 🧪 Testing

### Test on LeetCode

1. Navigate to any LeetCode problem:
   - [LeetCode - Two Sum](https://leetcode.com/problems/two-sum/)
   - [LeetCode - Reverse String](https://leetcode.com/problems/reverse-string/)
   
2. Click the **Student Buddy** extension icon in your toolbar

3. You should see:
   - Problem title displayed
   - Three hint buttons (Hint 1, Hint 2, Final Hint)
   - A toggle for "Request Code in Final Hint"
   - A counter showing hints used

4. Click "Hint 1" to test:
   - A loading spinner should appear
   - After 1-2 seconds, a conceptual hint should appear
   - The counter should increment to "1"

### Example Test Cases

**Problem: Two Sum**
- **Hint 1**: "Think about what data structure allows O(1) lookup"
- **Hint 2**: "A hash map can store seen numbers for quick lookup"
- **Final Hint** (without code): "Loop through array once, store numbers in a map"
- **Final Hint** (with code): Full Python/JavaScript solution

**Problem: Reverse String**
- **Hint 1**: "What if you used two pointers?"
- **Hint 2**: "Start at both ends, swap and move inward"
- **Final Hint** (without code): Pseudocode of two-pointer approach

## 🔐 Security & Privacy

### What We Track
- **Problem title and description** (sent to LLM)
- **Your hint level preference** (1, 2, or 3)
- **Local storage**: Hints used per problem (stored locally, not sent anywhere)

### What We DON'T Track
- Your actual code submissions
- Your personal data
- Browser history or cookies
- User credentials

### Best Practices
1. **Never share your API key** - Treat it like a password
2. **Don't commit keys to git** - Use `.gitignore` and environment variables
3. **Rotate keys regularly** - Delete old keys from your API provider dashboard
4. **Use appropriate API scopes** - Only enable what's needed
5. **Monitor API usage** - Check your API provider's dashboard for unexpected usage

### API Security Notes
- Requests go directly from your browser to the LLM provider (no intermediate server)
- Your problem data is NOT stored on our servers
- Each request includes only the problem title/description, never your code

## ⚙️ Configuration

### Changing the LLM Provider

In `api.js`:

```javascript
// For OpenAI (gpt-3.5-turbo or gpt-4)
const PROVIDER = 'openai';
const API_KEY = 'sk-...';

// For Google Gemini
const PROVIDER = 'gemini';
const API_KEY = 'AIza...';

// For Anthropic Claude
const PROVIDER = 'anthropic';
const API_KEY = 'sk-ant-...';
```

### Adjusting Hint Levels

Edit `prompts.js` to customize hint templates:

```javascript
const HINT_TEMPLATES = {
  level1: 'Your custom Level 1 template...',
  level2: 'Your custom Level 2 template...',
  final: 'Your custom Final template...'
};
```

### Rate Limiting

In `background.js`:

```javascript
const RATE_LIMIT_MS = 2000; // Change to 1000 for 1 request per second
```

## 🐛 Troubleshooting

### Issue: "API key not configured" Error

**Solution**: Make sure you've replaced `'REPLACE_WITH_YOUR_API_KEY'` in `api.js` with your actual API key.

### Issue: Extension Icon Not Showing

**Solution**:
1. Go to `chrome://extensions/`
2. Ensure extension is enabled
3. Try reloading the extension (toggle off/on)
4. Reload the LeetCode page

### Issue: "Content script not initialized" Error

**Solution**:
1. Reload the LeetCode page
2. Check that you're on a supported platform:
   - `https://leetcode.com/problems/*`
   - `https://www.geeksforgeeks.org/*`
   - `https://www.codingninjas.com/*`

### Issue: Hints Not Displaying

**Solution**:
1. Check API key has remaining credits (check provider dashboard)
2. Open Chrome DevTools (F12) → Console → Check for errors
3. Verify PROVIDER is set correctly in `api.js`
4. Check internet connection

### Issue: Extension Keeps Getting Disabled

**Solution**: If using `@@@` or other special characters in API key, try URL-encoding it or moving to a `config.js` file instead.

## 📝 Logs & Debugging

### Enable Logging

The extension logs to the browser console:

1. Right-click → **Inspect** (or press F12)
2. Go to **Console** tab
3. Look for messages starting with `[Content]`, `[Popup]`, `[Background]`, `[API]`

Common logs:
```
[Content] Student Buddy content script loaded
[Popup] Initializing...
[Popup] Problem loaded: Two Sum
[API] Requesting hint: {"level":1,"allowCode":false}
[API] Hint generated successfully
```

### Debug API Calls

In the Console, you can manually test the API:

```javascript
// Test hint generation
getHint({
  problemTitle: 'Two Sum',
  problemText: 'Given an array of integers, return indices of two numbers that add up to a target.',
  level: 1,
  allowCode: false
}).then(result => console.log(result));
```

## 🛠️ Development

### Project Roadmap

**Planned Features:**
- [ ] Support for more coding platforms (HackerEarth, CodeChef, InterviewBit)
- [ ] Problem history and bookmarks
- [ ] Difficulty-based hint personalization
- [ ] Language-specific hint generation (Python, Java, JavaScript, C++)
- [ ] Conversation-based hints (follow-up questions)
- [ ] Custom hint styles and preferences
- [ ] Export hints as study notes
- [ ] Collaboration features (share hints with study group)

**Code TODOs:**
Search the codebase for `TODO:` comments:

```bash
grep -r "TODO:" . --include="*.js"
```

Key areas for improvement:
- `api.js`: Add caching, request validation, fallback providers
- `content.js`: Add more selector patterns for site compatibility
- `popup.js`: Add hint history, search, filtering
- `background.js`: Implement proper analytics, WebSocket support
- `prompts.js`: Add language-specific templates, personalization

### Adding Support for More Coding Sites

1. Update `manifest.json` to include the site's URL pattern in `host_permissions` and `content_scripts.matches`
2. Add detection function in `content.js` (e.g., `isCodingPlatformX()`)
3. Add extraction function with appropriate selectors
4. Test on the platform

Example:

```javascript
// In content.js
function isCodeChef() {
  return window.location.hostname.includes('codechef.com');
}

function extractCodeChefData(problem) {
  let titleEl = document.querySelector('[class*="problem-title"]');
  if (titleEl) {
    problem.title = safeTextContent(titleEl);
  }
  // ... add more selectors
}
```

## 📦 Building & Packaging

### Create an Extension ZIP

Using npm (optional):

```bash
npm run zip
```

Or manually:

```bash
# Windows PowerShell
Compress-Archive -Path "student-buddy-extension" -DestinationPath "student-buddy-extension.zip"

# macOS/Linux
zip -r student-buddy-extension.zip student-buddy-extension/ -x "*.git*" "*.gitignore" ".env"
```

The ZIP can be:
- Distributed to friends (they can load unpacked locally)
- Uploaded to Chrome Web Store (requires developer account and payment)

## 📄 License

This project is provided as-is for educational purposes. Feel free to modify and distribute locally.

## 🤝 Contributing

Found a bug or have a feature idea? You can:
1. Modify the code locally
2. Test thoroughly
3. Submit feedback

## 📞 Support

### Getting Help

1. **Check Console Logs**: F12 → Console tab → Look for errors
2. **Read TODOs**: Search for `TODO:` comments in the code
3. **Review README**: This file has troubleshooting section
4. **Test API Directly**: In Console, run `getHint(...)` to isolate issues

### Common Questions

**Q: Will this help me cheat on contests?**
A: No, it's designed for learning. Hints won't give away solutions without your consent, and should be used to understand concepts.

**Q: Can I use any API key from OpenAI?**
A: Yes, any OpenAI API key works. You may need to add billing info to your OpenAI account.

**Q: Is my data safe?**
A: Yes, data goes directly to your chosen LLM provider (OpenAI, Gemini, etc.), not through our servers. Check their privacy policies.

**Q: Can I modify the hints?**
A: Yes, edit `prompts.js` to customize the templates.

**Q: Does this work offline?**
A: No, it requires internet and an API key. It's not a local solution.

---

**Made with ❤️ for DSA learners everywhere**

Happy problem-solving! 🚀
