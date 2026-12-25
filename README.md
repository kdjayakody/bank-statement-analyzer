# Bank Statement Analyzer

A web app that uses Google Gemini to extract transaction data from uploaded bank statement images and shows it in a structured table.

**Live demo:** [https://kdjayakody.github.io/bank-statement-analyzer/](https://kdjayakody.github.io/bank-statement-analyzer/)

The GitHub Pages demo runs entirely in the browser. Enter your own Gemini API key in the UI; the key is stored only in `localStorage` on your device.

## Features

- Upload one or more bank statement **images** (PNG, JPG, GIF) by clicking or drag and drop.
- Sends the images to Gemini (`gemini-2.5-flash`) and asks it to extract every transaction row.
- Displays the extracted transactions in a table with **Date**, **Particulars**, **Payments**, **Receipts** and **Balance** columns.
- Currency formatting for payment and receipt amounts; empty values are shown as `-`.
- Loading indicator, error messages, and a **Clear** button to reset the selection.
- Bring-your-own Gemini API key: paste a key in the UI, or set `GEMINI_API_KEY` for local development.
- Light and dark styling with Tailwind CSS (loaded from CDN).

## Tech stack

- React 19 + TypeScript
- Vite 6
- [`@google/genai`](https://www.npmjs.com/package/@google/genai) (Google Gemini API)
- Tailwind CSS (CDN)

## Live demo

Open [https://kdjayakody.github.io/bank-statement-analyzer/](https://kdjayakody.github.io/bank-statement-analyzer/) and:

1. Create a Gemini API key at [Google AI Studio](https://aistudio.google.com/apikey).
2. Paste the key into the app. It is saved in this browser's `localStorage` only.
3. Upload bank statement images and click **Extract Data**.

Do not commit API keys. The public demo is built without a shared secret.

## Local setup

**Prerequisites:** Node.js 18+

1. Install dependencies:

   ```bash
   npm install
   ```

2. Optional: create a `.env.local` file in the project root and set your Gemini API key:

   ```bash
   GEMINI_API_KEY=your_gemini_api_key
   ```

   `vite.config.ts` exposes `GEMINI_API_KEY` to the app as `process.env.API_KEY`. If this variable is not set, the app asks for a key in the UI.

3. Start the development server (runs on port 3000):

   ```bash
   npm run dev
   ```

Other scripts:

```bash
npm run build    # production build (uses base path /bank-statement-analyzer/)
npm run preview  # preview the production build
```

When previewing the production build locally, open `http://localhost:4173/bank-statement-analyzer/`.

## GitHub Pages

Pushes to `main` run `.github/workflows/deploy-pages.yml`, which builds the app and deploys `dist/` with GitHub Pages.

If this is the first deploy, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.

## Project structure

```
App.tsx                        Main screen: API key entry, upload flow, results
components/ApiKeyForm.tsx      Browser form for entering a Gemini API key
components/FileUpload.tsx      Image picker / drag-and-drop area and action buttons
components/StatementTable.tsx  Table of extracted transactions
components/Loader.tsx          Loading indicator
services/apiKey.ts             Reads the API key from localStorage or local env
services/geminiService.ts      Calls Gemini and parses the JSON transaction list
types.ts                       Transaction type
```

## License

This project is licensed under the [MIT License](LICENSE).
