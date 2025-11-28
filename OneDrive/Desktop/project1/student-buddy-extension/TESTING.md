# 🧪 TESTING GUIDE - Student Buddy Extension

Complete guide to testing the extension with real examples.

## Prerequisites

- ✅ Extension loaded in Chrome (`chrome://extensions/`)
- ✅ API key configured in `api.js`
- ✅ Open Chrome DevTools (F12)

---

## Test 1: Basic Problem Detection

**Goal**: Verify the extension detects problem correctly

**Steps**:
1. Go to: https://leetcode.com/problems/two-sum/
2. Click **Student Buddy** extension icon
3. Check popup shows:
   - Title: "Two Sum"
   - Subtitle: "Difficulty: Easy"
   - Problem ID: "two-sum"
   - Hints used: 0

**Expected Output**:
```
Problem Title: Two Sum
Difficulty: Easy
Problem ID: two-sum
Hints used: 0
```

**Debug**: If nothing shows:
- Open DevTools Console (F12)
- Look for `[Content] Problem loaded:` message
- Check for errors in the console

---

## Test 2: Request Hint Level 1

**Goal**: Verify hint generation works

**Steps**:
1. Stay on the Two Sum problem
2. In popup, click **"💡 Hint 1"** button
3. Watch for loading spinner
4. Wait 1-2 seconds
5. Hint text should appear

**Expected Hint (Example)**:
```
"Think about what data structure allows O(1) lookup time for checking if a number exists. 
A HashMap or HashSet could be useful here. Consider storing numbers you've seen as you 
iterate through the array."
```

**What's happening**:
- Button disables (greyed out)
- Loading spinner shows
- API call sends to LLM (OpenAI/Gemini/Anthropic)
- Response parsed and displayed
- Hints counter increments to 1

**Debug**: If hint doesn't appear:
- Open DevTools → Console
- Look for `[API] Requesting hint:`
- Check for network errors or API key issues
- Verify API key has remaining credits

---

## Test 3: Multiple Hints

**Goal**: Test all three hint levels

**Problem**: Still on Two Sum

**Steps**:

### Hint 1 (Already done above)
- Expected: Conceptual hint

### Hint 2
1. Click **"💡💡 Hint 2"** button
2. Wait for hint to appear
3. Check hint counter increments to 2

**Expected Hint 2 (Example)**:
```
"You could use a two-pointer approach or a hash map. 
The hash map approach:
1. Create a map to store numbers you've seen
2. For each number in the array:
   - Check if (target - current number) exists in the map
   - If yes, you found your pair
   - If no, add current number to the map
This gives O(n) time complexity."
```

### Final Hint (Default: No Code)
1. Check that "Request Code in Final Hint" toggle is **OFF**
2. Click **"🚀 Final Hint"** button
3. Wait for hint to appear
4. Check hint counter increments to 3

**Expected Final Hint (Example, without code)**:
```
"Use a single-pass approach with a hash map:
1. Initialize an empty map
2. Iterate through the array once
3. For each number, check if (target - number) is in the map
4. If found, return indices [i, map.get(target-number)]
5. Otherwise, store the current number and its index

Time Complexity: O(n)
Space Complexity: O(n) for the hash map"
```

### Final Hint (With Code Enabled)
1. Toggle **"Request Code in Final Hint"** ON
2. Click **"🚀 Final Hint"** again
3. Notice it may include actual code now

**Expected Final Hint (With Code, Example)**:
```
"Solution using hash map:

def twoSum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []

Time: O(n), Space: O(n)"
```

**Debug**: If hints are identical:
- Your LLM model might not differentiate levels
- Modify prompt templates in `prompts.js` for better distinction
- Try a different model (GPT-4 is better than 3.5-turbo)

---

## Test 4: Local Storage Persistence

**Goal**: Verify hint count persists across page reloads

**Steps**:
1. Go to Two Sum problem
2. Get 3 hints (hints counter shows 3)
3. Close the popup (click elsewhere)
4. Click extension icon again
5. Check hints counter still shows 3

**Expected**: Counter = 3 (not reset)

**Debug**: Open DevTools → Application → Local Storage → Check for `hints_two-sum` key

---

## Test 5: Multiple Problems

**Goal**: Verify separate tracking per problem

**Problem 1**: Two Sum (already has 3 hints)

**Steps**:
1. Go to: https://leetcode.com/problems/reverse-string/
2. Click extension icon
3. Check title changed to "Reverse String"
4. Check hints counter reset to 0
5. Get 1 hint
6. Go back to Two Sum
7. Check hints counter is 3 again

**Expected**: Each problem tracks hints independently

---

## Test 6: Code Request Toggle

**Goal**: Verify toggle works correctly

**Steps**:
1. On any problem, toggle **"Request Code in Final Hint"** OFF
2. Open DevTools → Console
3. Get a final hint
4. Look for `[Popup] Code toggle set to:` message
5. Check message says `false`
6. Toggle ON
7. Check console message says `true`

**Expected**: Toggle persists across reloads (stored in localStorage)

---

## Test 7: Error Handling

**Goal**: Test error scenarios

### Missing API Key
1. Edit `api.js`, change key to `REPLACE_WITH_YOUR_API_KEY`
2. Click extension icon
3. Click any hint button
4. Should show error: "API key not configured. See README.md"

### Invalid API Key
1. Edit `api.js`, change key to `sk-test123invalid`
2. Click any hint button
3. Should show error with API provider's message (e.g., "401 Unauthorized")

### Offline Mode
1. Go to DevTools → Network tab
2. Check "Offline" option
3. Click hint button
4. Should show error: "Network error calling [Provider]"

**Expected**: Clear error messages in popup, console logs with details

---

## Test 8: Different Platforms

### GeeksForGeeks
1. Go to: https://www.geeksforgeeks.org/
2. Search for a problem (e.g., "LRU Cache")
3. Click extension icon
4. Should detect problem title
5. Get a hint

### Coding Ninjas (CodeStudio)
1. Go to: https://www.codingninjas.com/
2. Browse problems
3. Click on a problem
4. Click extension icon
5. Should detect problem title

**Expected**: Works on all supported platforms

---

## Test 9: UI Responsiveness

**Goal**: Verify popup UI is responsive

**Steps**:
1. Open popup
2. Check fonts and colors are visible
3. Click buttons while hint is loading
4. Buttons should remain disabled
5. Loading spinner should spin
6. After hint appears, buttons should re-enable

**Expected**: Smooth animations, responsive design

---

## Test 10: Console Logging

**Goal**: Verify debugging information is logged

**Steps**:
1. Open DevTools → Console
2. Click extension icon
3. Get a hint
4. Look for messages with these prefixes:
   - `[Content]` - Content script messages
   - `[Popup]` - Popup script messages
   - `[Background]` - Service worker messages
   - `[API]` - API integration messages

**Expected Console Output**:
```
[Content] Student Buddy content script loaded
[Popup] Initializing...
[Popup] Message received: getProblemData
[Popup] Problem loaded: Two Sum
[Popup] Requesting hint level 1...
[API] Requesting hint: {level: 1, allowCode: false}
[API] Hint generated successfully
[Popup] Hint displayed successfully
```

---

## Test 11: Advanced - Provider Testing

### Test with Different Providers

**OpenAI**:
```javascript
const PROVIDER = 'openai';
const API_KEY = 'sk-...';
```

**Gemini**:
```javascript
const PROVIDER = 'gemini';
const API_KEY = 'AIza...';
```

**Anthropic**:
```javascript
const PROVIDER = 'anthropic';
const API_KEY = 'sk-ant-...';
```

Get a hint with each provider and compare results.

---

## Test 12: Manual API Testing

**Goal**: Test API directly from console

**Steps**:
1. Open DevTools → Console
2. Paste this code:

```javascript
getHint({
  problemTitle: 'Two Sum',
  problemText: 'Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target.',
  level: 1,
  allowCode: false
}).then(result => {
  console.log('Result:', result);
  if (result.success) {
    console.log('Hint:', result.text);
  } else {
    console.error('Error:', result.error);
  }
});
```

3. Press Enter
4. Check console for response

**Expected**: Should return hint text or error message

---

## Test 13: Storage Inspection

**Goal**: Verify Chrome storage contains correct data

**Steps**:
1. Open DevTools
2. Go to **Application** tab
3. Left sidebar → **Local Storage** → **chrome-extension://**
4. Look for entries like:
   - `hints_two-sum: "3"`
   - `hints_reverse-string: "1"`
   - `allowCodeToggle: true/false`

**Expected**: Keys match problems you've used

---

## Checklist: All Tests Passing ✅

- [ ] Test 1: Problem detection works
- [ ] Test 2: Hint Level 1 generates
- [ ] Test 3: All 3 hint levels work
- [ ] Test 4: Local storage persists
- [ ] Test 5: Multiple problems track separately
- [ ] Test 6: Code toggle works
- [ ] Test 7: Error handling is clear
- [ ] Test 8: Multiple platforms supported
- [ ] Test 9: UI is responsive
- [ ] Test 10: Console logs are useful
- [ ] Test 11: Multiple providers work
- [ ] Test 12: Manual API testing works
- [ ] Test 13: Storage is correct

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Hint doesn't show | Check API key, verify network, check DevTools console |
| Problem not detected | Reload page, check platform is supported |
| Extension disabled | Go to `chrome://extensions/`, enable it |
| Hints not persisting | Check `Application → Local Storage` for data |
| Toggle not working | Refresh extension (`chrome://extensions/` → refresh) |
| Slow hints | May be API provider issue, check their status page |

---

## Load Testing (Advanced)

Test with rapid requests:

```javascript
// Click hint button 3 times rapidly
// Should be rate-limited (wait ~2s between requests)
// Check background.js rate limiting works
```

---

## End-to-End Test Scenario

**Complete workflow**:

1. ✅ Load extension
2. ✅ Go to LeetCode problem
3. ✅ Get Hint 1 → understand approach
4. ✅ Think about solution
5. ✅ Get Hint 2 → refine approach
6. ✅ Try coding solution
7. ✅ Stuck? Get Final Hint (no code)
8. ✅ Still stuck? Toggle code and get Final Hint (with code)
9. ✅ Solve problem!
10. ✅ Move to next problem → counter resets

**Learning Outcome**: Student learned DSA concept through guided hints, not copy-paste

---

## Performance Benchmarks

Target metrics:
- **Hint generation**: < 2 seconds
- **Problem detection**: < 500ms
- **Storage operations**: Instant
- **UI responsiveness**: Always responsive (buttons clickable immediately)

---

That's it! You should now be able to thoroughly test the Student Buddy extension! 🎓
