import React, { useState } from 'react';

interface ApiKeyFormProps {
  error: string | null;
  onSave: (apiKey: string) => void;
}

const ApiKeyForm: React.FC<ApiKeyFormProps> = ({ error, onSave }) => {
  const [apiKey, setApiKey] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave(apiKey);
  };

  return (
    <div className="w-full max-w-5xl bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 md:p-12 ring-1 ring-slate-200 dark:ring-slate-700 flex flex-col items-center justify-center text-center">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">
        Provide Your Gemini API Key
      </h2>
      <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md">
        This application requires a Google Gemini API key to process your bank statements.
        Your key stays in this browser only and is never sent to our servers.
      </p>
      <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col gap-4">
        <label htmlFor="gemini-api-key" className="sr-only">
          Gemini API key
        </label>
        <input
          id="gemini-api-key"
          type="password"
          autoComplete="off"
          spellCheck={false}
          value={apiKey}
          onChange={(event) => setApiKey(event.target.value)}
          placeholder="Paste your Gemini API key"
          className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={apiKey.trim().length === 0}
          className="px-8 py-3 text-base font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 transition-all duration-300"
        >
          Save API Key
        </button>
      </form>
      {error && (
        <div className="mt-6 p-3 bg-red-100 dark:bg-red-900/50 border border-red-400 text-red-700 dark:text-red-300 rounded-lg text-sm">
          <p>{error}</p>
        </div>
      )}
      <p className="text-xs text-slate-500 dark:text-slate-500 mt-4">
        Get a key from{' '}
        <a
          href="https://aistudio.google.com/apikey"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline"
        >
          Google AI Studio
        </a>
        . For billing details, see the{' '}
        <a
          href="https://ai.google.dev/gemini-api/docs/billing"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline"
        >
          Gemini billing documentation
        </a>
        .
      </p>
    </div>
  );
};

export default ApiKeyForm;
