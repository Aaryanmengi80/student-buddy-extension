/**
 * STUDENT BUDDY - BACKGROUND.JS
 * Service Worker for Chrome Extension (Manifest V3)
 * Handles:
 * - Message mediation between content script and popup
 * - Rate limiting (basic implementation)
 * - Future WebSocket support (placeholder)
 * - Logging and debugging
 */

console.log('[Background] Service worker initialized');

// Rate limiting: track API requests
const rateLimitMap = new Map();
const RATE_LIMIT_MS = 2000; // 1 request per 2 seconds per problem

/**
 * Listen for messages from content scripts and popup
 */
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('[Background] Message received:', request.action, 'from', sender.url);
  
  if (request.action === 'checkRateLimit') {
    const problemId = request.problemId;
    const now = Date.now();
    const lastRequestTime = rateLimitMap.get(problemId) || 0;
    const timeSinceLastRequest = now - lastRequestTime;
    
    if (timeSinceLastRequest < RATE_LIMIT_MS) {
      const waitTime = Math.ceil((RATE_LIMIT_MS - timeSinceLastRequest) / 1000);
      console.log(`[Background] Rate limit: wait ${waitTime}s for problem ${problemId}`);
      sendResponse({
        limited: true,
        waitTime: waitTime
      });
    } else {
      rateLimitMap.set(problemId, now);
      console.log('[Background] Rate limit check passed');
      sendResponse({
        limited: false
      });
    }
  } else if (request.action === 'logEvent') {
    // Log analytics/usage events (placeholder for future analytics)
    console.log('[Background] Event logged:', request.event);
    sendResponse({ logged: true });
  } else {
    console.log('[Background] Unknown action:', request.action);
    sendResponse({ error: 'Unknown action' });
  }
});

/**
 * Handle extension install/update
 */
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('[Background] Extension installed');
    // TODO: Open welcome page on first install
    // chrome.tabs.create({ url: 'welcome.html' });
  } else if (details.reason === 'update') {
    console.log('[Background] Extension updated');
  }
});

/**
 * TODO: SECURITY: Implement secure API key handling
 * Consider using:
 * - chrome.storage.session for temporary API responses
 * - Message encryption for sensitive data
 * - Validate all incoming messages
 */

/**
 * TODO: PERFORMANCE: Implement caching
 * - Cache hint responses per problem (with TTL)
 * - Avoid duplicate API calls
 * - Use IndexedDB for larger storage
 */

/**
 * TODO: FUTURE: Add support for WebSocket connections
 * For real-time hint generation or streaming responses
 */

/**
 * Cleanup rate limit map periodically (every 5 minutes)
 */
setInterval(() => {
  console.log('[Background] Cleaning up rate limit map');
  rateLimitMap.clear();
}, 5 * 60 * 1000);
