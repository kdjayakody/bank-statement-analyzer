import React, { useState, useCallback } from 'react';
import { Transaction } from './types';
import { extractTransactions } from './services/geminiService';
import {
  clearStoredApiKey,
  hasApiKey,
  isUsingEnvApiKey,
  setStoredApiKey,
} from './services/apiKey';
import ApiKeyForm from './components/ApiKeyForm';
import FileUpload from './components/FileUpload';
import StatementTable from './components/StatementTable';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [apiKeyReady, setApiKeyReady] = useState<boolean>(() => hasApiKey());
  const [usingEnvApiKey, setUsingEnvApiKey] = useState<boolean>(() => isUsingEnvApiKey());

  const handleSaveApiKey = (apiKey: string) => {
    const trimmed = apiKey.trim();
    if (!trimmed) {
      setError('Please enter a Gemini API key.');
      return;
    }
    setStoredApiKey(trimmed);
    setApiKeyReady(true);
    setUsingEnvApiKey(false);
    setError(null);
  };

  const handleChangeApiKey = () => {
    clearStoredApiKey();
    setApiKeyReady(false);
    setUsingEnvApiKey(false);
    setError(null);
  };

  const handleFilesSelect = useCallback((selectedFiles: File[]) => {
    setFiles(selectedFiles);
    setTransactions([]);
    setError(null);
  }, []);

  const handleClear = useCallback(() => {
    setFiles([]);
    setTransactions([]);
    setError(null);
    setIsLoading(false);
  }, []);

  const processStatements = useCallback(async () => {
    if (files.length === 0) {
      setError('Please select at least one bank statement image.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setTransactions([]);

    try {
      const extractedData = await extractTransactions(files);
      setTransactions(extractedData);
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred during processing.';
      if (
        errorMessage.includes('API key not valid') ||
        errorMessage.includes('API_KEY_INVALID') ||
        errorMessage.includes('Requested entity was not found')
      ) {
        clearStoredApiKey();
        setApiKeyReady(false);
        setUsingEnvApiKey(false);
        setError('Your API key appears to be invalid. Please enter a valid Gemini API key to continue.');
      } else {
        setError(errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  }, [files]);

  return (
    <div className="min-h-screen container mx-auto p-4 sm:p-6 lg:p-8 flex flex-col items-center">
      <header className="w-full max-w-5xl text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400 mb-2">
          Bank Statement Analyzer
        </h1>
        <p className="text-md sm:text-lg text-slate-600 dark:text-slate-400">
          Upload your bank statement images and let Gemini AI extract the data for you.
        </p>
      </header>

      {apiKeyReady ? (
        <main className="w-full max-w-5xl bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 md:p-8 ring-1 ring-slate-200 dark:ring-slate-700">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-slate-500 dark:text-slate-400">
            <p>
              {usingEnvApiKey
                ? 'Using the Gemini API key from the local environment.'
                : 'Using a Gemini API key saved in this browser.'}
            </p>
            <button
              type="button"
              onClick={handleChangeApiKey}
              className="self-start sm:self-auto text-blue-600 dark:text-blue-400 hover:underline"
            >
              Change API key
            </button>
          </div>

          <FileUpload
            onFilesSelect={handleFilesSelect}
            onProcess={processStatements}
            onClear={handleClear}
            isProcessing={isLoading}
            selectedFileCount={files.length}
          />

          {isLoading && <Loader />}

          {error && (
            <div className="mt-6 p-4 bg-red-100 dark:bg-red-900/50 border border-red-400 text-red-700 dark:text-red-300 rounded-lg text-center">
              <p className="font-semibold">Error</p>
              <p>{error}</p>
            </div>
          )}

          {!isLoading && transactions.length > 0 && (
            <div className="mt-8">
              <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-200 mb-4">Extracted Transactions</h2>
              <StatementTable transactions={transactions} />
            </div>
          )}

          {!isLoading && transactions.length === 0 && !error && files.length > 0 && (
            <div className="mt-6 text-center text-slate-500 dark:text-slate-400">
              <p>Ready to process. Click the "Extract Data" button above.</p>
            </div>
          )}
        </main>
      ) : (
        <ApiKeyForm error={error} onSave={handleSaveApiKey} />
      )}

      <footer className="w-full max-w-5xl text-center mt-8 text-sm text-slate-500 dark:text-slate-500">
        <p>Powered by Google Gemini. For demonstration purposes only.</p>
      </footer>
    </div>
  );
};

export default App;
