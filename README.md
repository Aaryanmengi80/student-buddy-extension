# Student Buddy — DSA Mentor Chrome Extension

A Chrome extension by **Aaryan Mengi** that acts as a Data Structures and Algorithms mentor on LeetCode, GeeksforGeeks and Coding Ninjas, giving progressive hints without spoilers.

## Features

- Detects the problem title and description on supported coding platforms
- Three hint levels (conceptual, deeper, final) that avoid giving away the solution
- Optional code in the final hint, controlled by the user
- Tracks how many hints were used per problem
- Built-in rate limiting to prevent API spam
- Supports OpenAI, Google Gemini and Anthropic Claude as the LLM provider
- Manifest V3 with a lightweight popup UI and local-storage-backed state

## Tech stack

- JavaScript, Chrome Extensions Manifest V3 (content script, service worker, popup), HTML/CSS

## Project structure

The extension source currently lives in `OneDrive/Desktop/project1/student-buddy-extension/`:

- `manifest.json` — extension configuration
- `popup.html` / `popup.js` / `styles.css` — popup UI
- `content.js` — extracts problem details from the page
- `background.js` — service worker, messaging and rate limiting
- `api.js` — LLM provider integration
- `prompts.js` — hint prompt templates
- `utils.js` — storage and DOM helpers
- `icons/` — extension icons

## Run locally

1. Clone this repo and open `chrome://extensions` in Chrome.
2. Enable Developer mode and choose "Load unpacked".
3. Select the `OneDrive/Desktop/project1/student-buddy-extension` folder.
4. Add your own LLM API key as described in that folder's README (never commit API keys to git).
5. Open a problem on LeetCode, GeeksforGeeks or Coding Ninjas and click the extension icon.

## What I learned

Building this taught me the Manifest V3 architecture — content scripts, service workers and message passing — and how prompt design controls output quality: the hint levels only work because the prompts explicitly forbid full solutions until the final level.

## Author

Aaryan Mengi — https://github.com/Aaryanmengi80
