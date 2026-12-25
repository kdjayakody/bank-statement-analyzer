# Bank Statement Analyzer

A web app that uses Google Gemini to extract transaction data from uploaded bank statement images and shows it in a structured table.

## Features

- Upload one or more bank statement **images** (PNG, JPG, GIF) by clicking or drag and drop.
- Sends the images to Gemini (`gemini-2.5-flash`) and asks it to extract every transaction row.
- Displays the extracted transactions in a table with **Date**, **Particulars**, **Payments**, **Receipts** and **Balance** columns.
- Currency formatting for payment and receipt amounts; empty values are shown as `-`.
- Loading indicator, error messages, and a **Clear** button to reset the selection.
- Asks for a Gemini API key through the API key selection dialog (`window.aistudio`) before showing the upload screen.
- Light and dark styling with Tailwind CSS (loaded from CDN).

## Tech stack

- React 19 + TypeScript
- Vite 6
- [`@google/genai`](https://www.npmjs.com/package/@google/genai) (Google Gemini API)
- Tailwind CSS (CDN)

## Getting started

**Prerequisites:** Node.js

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root and set your Gemini API key:

   ```bash
   GEMINI_API_KEY=your_gemini_api_key
   ```

   `vite.config.ts` exposes `GEMINI_API_KEY` to the app as `process.env.API_KEY`.

3. Start the development server (runs on port 3000):

   ```bash
   npm run dev
   ```

Other scripts:

```bash
npm run build    # production build
npm run preview  # preview the production build
```

> This project was generated with Google AI Studio. The original AI Studio project link from the previous README: https://ai.studio/apps/drive/1iXcFkuqb6jXDP9vOS4J2jxgSuF_bioh5

## Project structure

```
App.tsx                        Main screen: API key check, upload flow, results
components/FileUpload.tsx      Image picker / drag-and-drop area and action buttons
components/StatementTable.tsx  Table of extracted transactions
components/Loader.tsx          Loading indicator
services/geminiService.ts      Calls Gemini and parses the JSON transaction list
types.ts                       Transaction type
```

## License

This project is licensed under the [MIT License](LICENSE).
