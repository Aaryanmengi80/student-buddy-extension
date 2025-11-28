/**
 * STUDENT BUDDY - POPUP.JS
 * Handles UI logic, hint button interaction, storage, and message passing
 */

// DOM Elements
const problemTitleEl = document.getElementById('problemTitle');
const problemSubtitleEl = document.getElementById('problemSubtitle');
const hintDisplayEl = document.getElementById('hintDisplay');
const hint1Btn = document.getElementById('hint1Btn');
const hint2Btn = document.getElementById('hint2Btn');
const hintFinalBtn = document.getElementById('hintFinalBtn');
const allowCodeToggle = document.getElementById('allowCodeToggle');
const hintsUsedEl = document.getElementById('hintsUsed');
const problemIdEl = document.getElementById('problemId');
const loadingIndicatorEl = document.getElementById('loadingIndicator');
const errorMessageEl = document.getElementById('errorMessage');
const errorTextEl = document.getElementById('errorText');

// State variables
let currentProblem = null;
let hintsUsedCount = 0;

/**
 * Initialize popup when opened
 */
document.addEventListener('DOMContentLoaded', () => {
  console.log('[Popup] Initializing...');
  
  // Request current problem data from content script
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs[0]) return;
    
    chrome.tabs.sendMessage(tabs[0].id, { action: 'getProblemData' }, (response) => {
      if (chrome.runtime.lastError) {
        console.warn('[Popup] Content script not ready:', chrome.runtime.lastError);
        showError('Content script not initialized. Please reload the page.');
        return;
      }
      
      if (response && response.success) {
        loadProblem(response.problem);
      } else {
        showError('Unable to detect problem. Please ensure you are on a coding problem page.');
      }
    });
  });
  
  // Restore toggle state
  chrome.storage.local.get('allowCodeToggle', (data) => {
    if (data.allowCodeToggle) {
      allowCodeToggle.checked = true;
    }
  });
  
  // Wire up event listeners
  hint1Btn.addEventListener('click', () => requestHint(1));
  hint2Btn.addEventListener('click', () => requestHint(2));
  hintFinalBtn.addEventListener('click', () => requestHint(3));
  
  allowCodeToggle.addEventListener('change', (e) => {
    // TODO: SECURITY: Ensure user explicitly consents before sending code
    chrome.storage.local.set({ allowCodeToggle: e.target.checked });
    console.log('[Popup] Code toggle set to:', e.target.checked);
  });
});

/**
 * Load problem data into UI
 * @param {Object} problem - Problem object with title, description, url, etc.
 */
function loadProblem(problem) {
  currentProblem = problem;
  
  // Extract a simple problem ID from URL (e.g., "two-sum")
  const problemId = extractProblemId(problem.url);
  
  // Display problem info
  problemTitleEl.textContent = problem.title || 'Untitled Problem';
  problemSubtitleEl.textContent = problem.difficulty ? `Difficulty: ${problem.difficulty}` : '';
  problemIdEl.textContent = problemId;
  
  // Load hint count from storage
  loadHintCount(problemId);
  
  console.log('[Popup] Problem loaded:', problem.title);
}

/**
 * Extract a simple problem ID from URL
 * @param {string} url
 * @returns {string}
 */
function extractProblemId(url) {
  if (!url) return '-';
  // For LeetCode: https://leetcode.com/problems/two-sum/ -> "two-sum"
  const match = url.match(/problems\/([^\/]+)/);
  return match ? match[1] : url.substring(url.lastIndexOf('/') + 1);
}

/**
 * Load the hint count for this problem from storage
 * @param {string} problemId
 */
function loadHintCount(problemId) {
  const key = `hints_${problemId}`;
  chrome.storage.local.get(key, (data) => {
    hintsUsedCount = data[key] || 0;
    hintsUsedEl.textContent = hintsUsedCount;
  });
}

/**
 * Increment and save hint count
 * @param {string} problemId
 */
function saveHintCount(problemId) {
  const key = `hints_${problemId}`;
  hintsUsedCount++;
  chrome.storage.local.set({ [key]: hintsUsedCount });
  hintsUsedEl.textContent = hintsUsedCount;
}

/**
 * Request a hint from the API
 * @param {number} level - 1, 2, or 3 (final)
 */
async function requestHint(level) {
  if (!currentProblem) {
    showError('No problem loaded.');
    return;
  }
  
  // Disable buttons and show loading
  setButtonsDisabled(true);
  showLoading(true);
  hideError();
  
  try {
    console.log(`[Popup] Requesting hint level ${level}...`);
    
    // Call API to get hint
    const result = await getHint({
      problemTitle: currentProblem.title,
      problemText: currentProblem.description,
      level: level,
      allowCode: allowCodeToggle.checked
    });
    
    if (result.success) {
      // Display hint
      displayHint(result.text);
      
      // Update storage
      const problemId = extractProblemId(currentProblem.url);
      saveHintCount(problemId);
      
      console.log('[Popup] Hint displayed successfully');
    } else {
      showError(result.error || 'Failed to generate hint.');
      console.error('[Popup] API error:', result.error);
    }
  } catch (err) {
    console.error('[Popup] Error requesting hint:', err);
    showError('An unexpected error occurred. Check console for details.');
  } finally {
    // Re-enable buttons and hide loading
    setButtonsDisabled(false);
    showLoading(false);
  }
}

/**
 * Display hint in the hint display area
 * @param {string} hintText
 */
function displayHint(hintText) {
  hintDisplayEl.innerHTML = '';
  
  // Simple parsing: if hint contains code block markers, format accordingly
  if (hintText.includes('```')) {
    const parts = hintText.split(/```/);
    parts.forEach((part, idx) => {
      if (idx % 2 === 0) {
        // Regular text
        const p = document.createElement('p');
        p.className = 'hint-text';
        p.textContent = part.trim();
        if (p.textContent) hintDisplayEl.appendChild(p);
      } else {
        // Code block
        const pre = document.createElement('div');
        pre.className = 'hint-code';
        pre.textContent = part.trim();
        hintDisplayEl.appendChild(pre);
      }
    });
  } else {
    const p = document.createElement('p');
    p.className = 'hint-text';
    p.textContent = hintText;
    hintDisplayEl.appendChild(p);
  }
}

/**
 * Show error message
 * @param {string} message
 */
function showError(message) {
  errorTextEl.textContent = message;
  errorMessageEl.style.display = 'block';
}

/**
 * Hide error message
 */
function hideError() {
  errorMessageEl.style.display = 'none';
}

/**
 * Show/hide loading indicator
 * @param {boolean} show
 */
function showLoading(show) {
  if (show) {
    loadingIndicatorEl.classList.add('active');
  } else {
    loadingIndicatorEl.classList.remove('active');
  }
}

/**
 * Disable/enable all hint buttons
 * @param {boolean} disabled
 */
function setButtonsDisabled(disabled) {
  hint1Btn.disabled = disabled;
  hint2Btn.disabled = disabled;
  hintFinalBtn.disabled = disabled;
}
