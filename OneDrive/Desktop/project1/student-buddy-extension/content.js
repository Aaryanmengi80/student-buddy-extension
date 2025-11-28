/**
 * STUDENT BUDDY - CONTENT.JS
 * Content script that extracts problem data from LeetCode/GFG/CodeStudio pages
 * Runs in the context of the web page and communicates with popup via message passing
 */

// Cache for problem data (to avoid re-scraping on every message)
let cachedProblemData = null;

// Initialize when script loads
console.log('[Content] Student Buddy content script loaded');

/**
 * Listen for messages from popup
 */
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('[Content] Message received:', request.action);
  
  if (request.action === 'getProblemData') {
    const problemData = extractProblemData();
    
    if (problemData) {
      sendResponse({
        success: true,
        problem: problemData
      });
    } else {
      sendResponse({
        success: false,
        error: 'Could not extract problem data'
      });
    }
  }
});

/**
 * Extract problem data from the current page
 * Uses multiple selectors to handle different page structures
 * Returns null if page structure is unexpected
 * 
 * @returns {Object|null} Problem object with { title, description, difficulty, url }
 */
function extractProblemData() {
  // Return cached data if available
  if (cachedProblemData) {
    return cachedProblemData;
  }
  
  const problem = {
    title: '',
    description: '',
    difficulty: '',
    url: window.location.href
  };
  
  // Detect which platform we're on and use appropriate selectors
  if (isLeetCode()) {
    extractLeetCodeData(problem);
  } else if (isGeeksForGeeks()) {
    extractGFGData(problem);
  } else if (isCodingNinjas()) {
    extractCodingNinjasData(problem);
  }
  
  // Validate that we extracted something meaningful
  if (problem.title && problem.description) {
    cachedProblemData = problem;
    return problem;
  }
  
  console.warn('[Content] Unable to extract problem data with expected selectors');
  return null;
}

/**
 * Check if we're on LeetCode
 */
function isLeetCode() {
  return window.location.hostname.includes('leetcode.com');
}

/**
 * Check if we're on GeeksForGeeks
 */
function isGeeksForGeeks() {
  return window.location.hostname.includes('geeksforgeeks.org');
}

/**
 * Check if we're on Coding Ninjas
 */
function isCodingNinjas() {
  return window.location.hostname.includes('codingninjas.com');
}

/**
 * Extract problem data from LeetCode
 * LeetCode uses React; selectors may change. Try multiple approaches.
 * 
 * @param {Object} problem
 */
function extractLeetCodeData(problem) {
  try {
    // Get title - try multiple selectors
    let titleEl = document.querySelector('[data-qa="question-title"]');
    if (!titleEl) titleEl = document.querySelector('h1');
    if (!titleEl) {
      const headings = document.querySelectorAll('h1, h2, h3');
      if (headings.length > 0) titleEl = headings[0];
    }
    
    if (titleEl) {
      problem.title = safeTextContent(titleEl).trim();
    }
    
    // Get difficulty - simple text search in limited area
    const diffText = document.body.textContent;
    if (diffText.includes('Easy')) {
      problem.difficulty = 'Easy';
    } else if (diffText.includes('Medium')) {
      problem.difficulty = 'Medium';
    } else if (diffText.includes('Hard')) {
      problem.difficulty = 'Hard';
    }
    
    // Extract description
    let descEl = document.querySelector('[data-qa="content"]');
    if (!descEl) {
      // Look for the description section more carefully
      const sections = document.querySelectorAll('section, [role="main"], main');
      if (sections.length > 0) descEl = sections[0];
    }
    
    if (descEl) {
      let fullText = safeTextContent(descEl);
      problem.description = fullText.substring(0, 500).trim();
    }
    
    // Fallback to page title
    if (!problem.title) {
      problem.title = document.title.split(' - ')[0].trim() || 'Problem';
    }
    
    // Fallback description
    if (!problem.description) {
      problem.description = 'Problem description not extracted. Please proceed with hints.';
    }
    
    console.log('[Content] LeetCode data extracted:', problem.title);
  } catch (err) {
    console.error('[Content] Error extracting LeetCode data:', err);
  }
}

/**
 * Extract problem data from GeeksForGeeks
 * 
 * @param {Object} problem
 */
function extractGFGData(problem) {
  // GFG typically has problem title in h1
  let titleEl = document.querySelector('h1');
  if (titleEl) {
    problem.title = safeTextContent(titleEl);
  }
  
  // Try to find difficulty
  let diffEl = document.querySelector('[class*="difficulty"], [class*="level"]');
  if (diffEl) {
    problem.difficulty = safeTextContent(diffEl);
  }
  
  // Description is usually in a main content area
  let descEl = document.querySelector('[class*="problem-statement"], [class*="problem_statement"], article');
  if (descEl) {
    problem.description = safeTextContent(descEl).substring(0, 500);
  }
  
  console.log('[Content] GFG data extracted:', problem.title);
}

/**
 * Extract problem data from Coding Ninjas (CodeStudio)
 * 
 * @param {Object} problem
 */
function extractCodingNinjasData(problem) {
  // Coding Ninjas problem title
  let titleEl = document.querySelector('h1, [class*="problem-title"]');
  if (titleEl) {
    problem.title = safeTextContent(titleEl);
  }
  
  // Difficulty level
  let diffEl = document.querySelector('[class*="difficulty"], [class*="level"]');
  if (diffEl) {
    problem.difficulty = safeTextContent(diffEl);
  }
  
  // Description
  let descEl = document.querySelector('[class*="problem-description"], [class*="description"], main');
  if (descEl) {
    problem.description = safeTextContent(descEl).substring(0, 500);
  }
  
  console.log('[Content] Coding Ninjas data extracted:', problem.title);
}

/**
 * Safely extract text content from an element
 * Handles cases where element might be null or have nested structure
 * Strips excessive whitespace
 * 
 * @param {Element} el
 * @returns {string}
 */
function safeTextContent(el) {
  if (!el) return '';
  
  // Remove script and style elements to avoid including their content
  const clonedEl = el.cloneNode(true);
  const scripts = clonedEl.querySelectorAll('script, style');
  scripts.forEach(s => s.remove());
  
  // Get text and clean up whitespace
  let text = clonedEl.textContent || clonedEl.innerText || '';
  text = text.replace(/\s+/g, ' ').trim();
  
  return text;
}

/**
 * Monitor for page changes (e.g., navigation to a new problem)
 * Clear cache when URL changes
 */
let lastUrl = window.location.href;

const observer = new MutationObserver(() => {
  // Check if URL changed
  if (window.location.href !== lastUrl) {
    lastUrl = window.location.href;
    cachedProblemData = null;
    console.log('[Content] URL changed, cleared cache');
  }
});

// Observe URL changes via history API
observer.observe(document.documentElement, {
  childList: true,
  subtree: true
});

// Also listen to popstate events (back/forward button)
window.addEventListener('popstate', () => {
  cachedProblemData = null;
  console.log('[Content] Navigation detected, cleared cache');
});

// TODO: SECURITY: Ensure we only send problem title and description, never user code
// TODO: PERFORMANCE: Consider adding debounce on extraction if called too frequently
// TODO: COMPATIBILITY: Add fallback for different problem site structures as they evolve
