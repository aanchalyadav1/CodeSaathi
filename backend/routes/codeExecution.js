const express = require('express');
const router = express.Router();
const axios = require('axios');

// Judge0 API configuration
const JUDGE0_API_URL = process.env.JUDGE0_API_URL || 'https://judge0-ce.p.rapidapi.com';
const JUDGE0_API_KEY = process.env.JUDGE0_API_KEY || '';

/**
 * Execute code using Judge0 API
 */
router.post('/run', async (req, res) => {
  try {
    const { source_code, language_id, stdin = '' } = req.body;

    if (!source_code || language_id === undefined) {
      return res.status(400).json({
        success: false,
        error: 'Source code and language ID are required'
      });
    }

    // Map our language identifiers to Judge0 language IDs
    const languageMap = {
      python: 71,   // Python 3.8.1
      cpp: 54,      // GCC 9.2.0 (C++17)
      java: 62,     // Java 15.0.2
      html: 0       // Not typically executed, but we'll handle it specially
    };

    const judge0LanguageId = languageMap[language_id];
    if (!judge0LanguageId && language_id !== 'html') {
      return res.status(400).json({
        success: false,
        error: `Unsupported language: ${language_id}`
      });
    }

    // For HTML, we just return success as it's not executed
    if (language_id === 'html') {
      return res.json({
        success: true,
        output: 'HTML rendered successfully (execution not applicable).',
        errors: null
      });
    }

    // Prepare request to Judge0 API
    const judge0Response = await axios.post(`${JUDGE0_API_URL}/submissions?base64_encoded=false&wait=true&fields=*`, {
      source_code,
      language_id: judge0LanguageId,
      stdin
    }, {
      headers: {
        'Content-Type': 'application/json',
        'X-RapidAPI-Key': JUDGE0_API_KEY,
        'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
      }
    });

    const submission = judge0Response.data;

    // Check if execution was successful
    if (submission.status.id >= 1 && submission.status.id <= 2) {
      // Still in queue or processing
      return res.status(202).json({
        success: false,
        error: 'Code is still being processed. Please try again in a moment.'
      });
    }

    if (submission.status.id === 3) {
      // Success
      return res.json({
        success: true,
        output: submission.stdout || 'Code executed successfully (no output).',
        errors: submission.stderr || null
      });
    } else {
      // Error occurred
      return res.json({
        success: false,
        output: null,
        errors: submission.stderr || submission.compile_output || 
               `Execution failed: ${submission.status.description}`
      });
    }
  } catch (error) {
    console.error('Code execution error:', error);
    
    // Handle Judge0 API specific errors
    if (error.response) {
      return res.status(error.response.status).json({
        success: false,
        error: error.response.data || 'Judge0 API error'
      });
    }
    
    return res.status(500).json({
      success: false,
      error: 'Internal server error during code execution'
    });
  }
});

module.exports = router;