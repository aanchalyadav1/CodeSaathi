// Code execution service that communicates with the backend API
export const executeCode = async (code, language) => {
  try {
    const response = await fetch('/api/run', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        source_code: code,
        language_id: language,
        stdin: '' 
      }),
    });

    if (!response.ok) {
      throw new Error(`Execution failed: ${response.statusText}`);
    }

    return response.json();
  } catch (error) {
    console.error('Code execution error:', error);
    return {
      success: false,
      output: null,
      errors: error.message || 'An unknown error occurred during code execution.'
    };
  }
};
