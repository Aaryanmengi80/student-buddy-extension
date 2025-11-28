/**
 * STUDENT BUDDY - API.JS
 * Handles API calls to LLM providers (OpenAI, Google Gemini, etc.)
 * Exports getHint() function for requesting hints
 * 
 * SECURITY: API key is a placeholder and must be replaced by the user.
 * DO NOT commit actual API keys to version control!
 */

// ============================================
// CONFIGURATION - REPLACE WITH YOUR DETAILS
// ============================================

// TODO: SECURITY: Replace with your actual API key
// See README.md for instructions on how to add your API key securely
const API_KEY = 'REPLACE_WITH_YOUR_API_KEY';

// TODO: SECURITY: Choose your LLM provider
// Options: 'openai', 'gemini', 'anthropic'
const PROVIDER = 'openai';

// API Endpoints (commented examples for different providers)
const API_ENDPOINTS = {
  openai: 'https://api.openai.com/v1/chat/completions',
  gemini: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',
  anthropic: 'https://api.anthropic.com/v1/messages'
};

// Model names
const MODELS = {
  openai: 'gpt-3.5-turbo',
  gemini: 'gemini-pro',
  anthropic: 'claude-3-sonnet-20240229'
};

/**
 * Main function to request a hint
 * @param {Object} options - { problemTitle, problemText, level, allowCode }
 * @returns {Promise<Object>} - { success: boolean, text?: string, error?: string }
 */
async function getHint({ problemTitle, problemText, level, allowCode }) {
  console.log('[API] Requesting hint:', { level, allowCode });
  
  // Validation
  if (!problemTitle) {
    return {
      success: false,
      error: 'Problem title is required'
    };
  }
  
  if (!API_KEY || API_KEY === 'REPLACE_WITH_YOUR_API_KEY') {
    return {
      success: false,
      error: 'API key not configured. See README.md for setup instructions.'
    };
  }
  
  try {
    // Build the prompt using our prompt templates
    const prompt = buildPrompt(problemTitle, problemText, level, allowCode);
    
    // Call the appropriate provider
    let result;
    switch (PROVIDER) {
      case 'openai':
        result = await callOpenAI(prompt);
        break;
      case 'gemini':
        result = await callGemini(prompt);
        break;
      case 'anthropic':
        result = await callAnthropic(prompt);
        break;
      default:
        return {
          success: false,
          error: `Unknown provider: ${PROVIDER}`
        };
    }
    
    if (result.success) {
      console.log('[API] Hint generated successfully');
      return result;
    } else {
      console.error('[API] Provider error:', result.error);
      return result;
    }
  } catch (error) {
    console.error('[API] Unexpected error:', error);
    return {
      success: false,
      error: `Error generating hint: ${error.message}`
    };
  }
}

/**
 * Build the prompt for the LLM
 * Uses the prompts.js module to get templates
 * 
 * @param {string} problemTitle
 * @param {string} problemText
 * @param {number} level - 1, 2, or 3
 * @param {boolean} allowCode
 * @returns {string}
 */
function buildPrompt(problemTitle, problemText, level, allowCode) {
  // Get template from prompts.js
  let template;
  if (level === 1) {
    template = HINT_TEMPLATES.level1;
  } else if (level === 2) {
    template = HINT_TEMPLATES.level2;
  } else {
    template = HINT_TEMPLATES.final;
  }
  
  // Interpolate variables
  let prompt = template
    .replace('{problemTitle}', problemTitle)
    .replace('{problemText}', problemText || '')
    .replace('{allowCode}', allowCode ? 'YES' : 'NO');
  
  return prompt;
}

/**
 * Call OpenAI API
 * Using Chat Completions endpoint
 * 
 * @param {string} prompt
 * @returns {Promise<Object>}
 */
async function callOpenAI(prompt) {
  try {
    const response = await fetch(API_ENDPOINTS.openai, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: MODELS.openai,
        messages: [
          {
            role: 'system',
            content: 'You are a helpful DSA (Data Structures and Algorithms) mentor who provides clear, concise hints without spoiling solutions.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 500
      })
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        error: `OpenAI API error: ${response.status} ${errorData.error?.message || ''}`
      };
    }
    
    const data = await response.json();
    const text = data.choices?.[0]?.message?.content || '';
    
    if (!text) {
      return {
        success: false,
        error: 'No response from OpenAI API'
      };
    }
    
    return {
      success: true,
      text: text.trim()
    };
  } catch (error) {
    return {
      success: false,
      error: `Network error calling OpenAI: ${error.message}`
    };
  }
}

/**
 * Call Google Gemini API
 * Using generative language API
 * 
 * @param {string} prompt
 * @returns {Promise<Object>}
 */
async function callGemini(prompt) {
  try {
    const endpoint = `${API_ENDPOINTS.gemini}?key=${API_KEY}`;
    
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 500
        }
      })
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        error: `Gemini API error: ${response.status} ${errorData.error?.message || ''}`
      };
    }
    
    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    
    if (!text) {
      return {
        success: false,
        error: 'No response from Gemini API'
      };
    }
    
    return {
      success: true,
      text: text.trim()
    };
  } catch (error) {
    return {
      success: false,
      error: `Network error calling Gemini: ${error.message}`
    };
  }
}

/**
 * Call Anthropic Claude API
 * 
 * @param {string} prompt
 * @returns {Promise<Object>}
 */
async function callAnthropic(prompt) {
  try {
    const response = await fetch(API_ENDPOINTS.anthropic, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'anthropic-version': '2023-06-01',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: MODELS.anthropic,
        max_tokens: 500,
        system: 'You are a helpful DSA (Data Structures and Algorithms) mentor who provides clear, concise hints without spoiling solutions.',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      })
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        error: `Anthropic API error: ${response.status} ${errorData.error?.message || ''}`
      };
    }
    
    const data = await response.json();
    const text = data.content?.[0]?.text || '';
    
    if (!text) {
      return {
        success: false,
        error: 'No response from Anthropic API'
      };
    }
    
    return {
      success: true,
      text: text.trim()
    };
  } catch (error) {
    return {
      success: false,
      error: `Network error calling Anthropic: ${error.message}`
    };
  }
}

/**
 * TODO: SECURITY: Implement request validation and sanitization
 * - Check for prompt injection attempts
 * - Validate response size
 * - Rate limit requests on client side
 */

/**
 * TODO: PERFORMANCE: Add caching layer
 * - Cache hints per problem (with TTL)
 * - Use chrome.storage.session for short-term storage
 * - Avoid duplicate API calls
 */

/**
 * TODO: FUTURE: Add support for different LLM providers
 * - Implement provider auto-detection based on API key format
 * - Add fallback provider if primary fails
 */
