/**
 * STUDENT BUDDY - PROMPTS.JS
 * Contains prompt templates for different hint levels
 * These templates are used by api.js to build requests to LLMs
 * 
 * Philosophy:
 * - Hint 1: Conceptual guidance (what to think about)
 * - Hint 2: Deeper guidance (approach/algorithm direction)
 * - Final Hint: May include code only if user explicitly requests
 * 
 * NO SPOILERS unless allowCode=true
 */

/**
 * Prompt templates with placeholders
 * Placeholders:
 * - {problemTitle}: Name of the problem
 * - {problemText}: Problem description
 * - {allowCode}: "YES" or "NO"
 */
const HINT_TEMPLATES = {
  /**
   * Level 1: Initial hint
   * Focus on understanding the problem, not solving it
   */
  level1: `You are a DSA (Data Structures and Algorithms) mentor. A student is working on this problem:

Title: {problemTitle}
Description: {problemText}

Provide a LEVEL 1 HINT - a brief, conceptual hint that helps the student understand the problem better without revealing the solution.

Guidelines:
- Ask guiding questions or suggest what concepts to think about
- Mention data structures or algorithmic paradigms that might be relevant
- Do NOT provide code or step-by-step solutions
- Keep it under 200 words
- Be encouraging and supportive

Your hint:`,

  /**
   * Level 2: Deeper hint
   * Guide toward approach/algorithm direction
   */
  level2: `You are a DSA (Data Structures and Algorithms) mentor. A student is working on this problem:

Title: {problemTitle}
Description: {problemText}

Provide a LEVEL 2 HINT - a more detailed hint that guides the student toward the right approach or algorithm, but still without revealing the complete solution.

Guidelines:
- Suggest specific algorithms or techniques (e.g., "consider a greedy approach", "this might need dynamic programming")
- Outline the general approach step-by-step in pseudocode-like language (no actual code)
- Mention edge cases to watch out for
- Do NOT provide working code
- Keep it under 300 words
- Be encouraging

Your hint:`,

  /**
   * Final Hint: May include code if explicitly requested
   */
  final: `You are a DSA (Data Structures and Algorithms) mentor. A student is working on this problem:

Title: {problemTitle}
Description: {problemText}

Provide a FINAL HINT for this problem.

Guidelines:
- If allowCode = YES: You may provide a complete or mostly-complete solution with code
- If allowCode = NO: Provide a very detailed hint with pseudocode, but no actual working code
- Explain the key insight(s) of the solution
- Include time and space complexity analysis
- Keep it clear and well-commented
- Be encouraging

allowCode: {allowCode}

Your hint:`
};

/**
 * Example usage in api.js:
 * 
 * function buildPrompt(problemTitle, problemText, level, allowCode) {
 *   let template;
 *   if (level === 1) {
 *     template = HINT_TEMPLATES.level1;
 *   } else if (level === 2) {
 *     template = HINT_TEMPLATES.level2;
 *   } else {
 *     template = HINT_TEMPLATES.final;
 *   }
 *   
 *   return template
 *     .replace('{problemTitle}', problemTitle)
 *     .replace('{problemText}', problemText || '')
 *     .replace('{allowCode}', allowCode ? 'YES' : 'NO');
 * }
 */

/**
 * TODO: IMPROVEMENT: Add language-specific templates
 * - Different prompts for Python, JavaScript, Java, C++
 * - Adjust to match student's preferred language
 */

/**
 * TODO: IMPROVEMENT: Personalization
 * - Track student's skill level (easy, medium, hard)
 * - Adjust hint difficulty based on previous interactions
 * - Add follow-up questions for deeper learning
 */

/**
 * TODO: IMPROVEMENT: Problem type-specific hints
 * - Different hints for array problems vs tree problems
 * - Specific guidance for "hard" category problems
 * - Common pitfall warnings based on problem type
 */
