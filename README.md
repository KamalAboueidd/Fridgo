# Fridgo

> Fridgo is a full-stack smart kitchen and nutrition web application designed to reduce household food waste, simplify daily meal decisions, and provide instant nutritional visibility. Users can scan refrigerator photos to catalog ingredients, generate matched recipes with calorie estimates, interact with a context-aware cooking assistant, and look up nutrition facts or product barcodes in real time.

![Fridgo Hero Visual](public/fridge_hero_editorial.jpg)

---

## Problem Statement

> Households routinely discard unused groceries due to forgotten inventory, spend unnecessary time deciding what to cook with leftover ingredients, and struggle to calculate accurate calorie and macronutrient totals across everyday meals. Most recipe applications assume users will shop for new ingredients rather than starting from what is already available in their refrigerator.

### How Fridgo Addresses This

> Fridgo reverses the traditional recipe workflow by starting from existing inventory. A single photo upload or manual entry builds an active ingredient catalog that drives matched recipe recommendations, real-time ingredient substitution guidance, and live calorie aggregation without requiring account registration or complex setup.

---

## Core Features

### 1. Visual Fridge Scanner (`/detect`)

> Users drag and drop or upload a refrigerator photograph into the workspace scanner. The `/api/detect` serverless endpoint encodes the image and queries Google Gemini Vision (`gemini-3.5-flash-lite`) with a strict JSON schema to extract visible ingredients, categories, estimated quantities, and match confidence scores. Users can also add or remove ingredients manually at any time.

### 2. Inventory-Matched Recipe Engine (`/detect`)

> Given the active ingredient catalog, `/api/recipes` generates tailored recipes designed to maximize existing items. Each recipe includes a match percentage, preparation time, estimated calorie count, matched and additional ingredients, and step-by-step instructions. Dish imagery is enriched dynamically through TheMealDB public API, with automatic live TheMealDB fallback when no Gemini API key is configured.

### 3. Context-Aware Cooking Assistant (`/detect`)

> The integrated chat assistant (`/api/chat`) maintains awareness of both the user's current refrigerator inventory and the currently selected recipe. It handles ingredient substitutions, portion scaling, calorie questions, and step-by-step cooking guidance, automatically responding in English or Arabic based on the user's input language.

### 4. Nutrition, Barcode, and Dish Explorer (`/nutrition`)

> Powered entirely by zero-key public APIs via `/api/nutrition`, this module enables users to search any food item or enter an 8 to 14 digit product barcode (OpenFoodFacts) to inspect calories per 100g, protein, carbohydrates, fat, and Nutri-Score grades. Users can combine multiple items in a live Meal Calorie Calculator, send any food directly to their Fridge Inventory, or browse global dishes and video tutorials via TheMealDB.

### 5. Bilingual Dark-First Experience

> The interface is built with a neutral obsidian dark palette (`#09090B`, `#121214`, `#18181B`), unified typography (`Plus Jakarta Sans` for English and `Cairo` for Arabic), full RTL/LTR layout adaptation, a responsive bottom-sheet mobile menu, and a single-viewport (`100vh`) desktop workspace on `/detect`.

---

## Tech Stack

> Fridgo is engineered with a modern React frontend paired with lightweight Node.js serverless API routes that run identically during local Vite development and on Vercel production deployments without requiring a separate backend server.

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| Frontend Framework | React 19, Vite 8 | Fast component rendering, bundling, and local API middleware |
| State Management | Redux Toolkit, React Redux | Centralized state for inventory, recipes, and chat history |
| Routing | React Router v7 | Client-side navigation across `/`, `/detect`, `/nutrition`, and `404` |
| Styling & Motion | Tailwind CSS v3, Framer Motion, Lucide React | Utility-first dark UI, responsive layouts, and subtle transitions |
| AI Vision & Chat | Google Gemini API (`gemini-3.5-flash-lite`) | Structured ingredient detection, recipe generation, and culinary chat |
| Nutrition & Barcode Data | OpenFoodFacts Public API | Free food search and barcode calorie/macro lookup (no API key) |
| Global Recipes & Media | TheMealDB Public API | Free dish search, random meal discovery, and verified food imagery |
| Deployment | Vercel Serverless Functions & SPA Rewrites | Unified frontend hosting, `/api/*` execution, and clean SPA routing |

---

## System Architecture

> All external AI and third-party API calls are proxied through serverless endpoints in `api/`. This keeps `GEMINI_API_KEY` strictly on the server, prevents browser CORS failures on public nutrition endpoints, and allows local development via a custom Vite middleware plugin in `vite.config.js`.

```text
Browser (React + Redux Toolkit)
   |
   |-- POST /api/detect      --> Google Gemini Vision (Structured JSON Ingredients)
   |-- POST /api/recipes     --> Google Gemini + TheMealDB (Matched Recipes & Photos)
   |-- POST /api/chat        --> Google Gemini (Recipe-Aware Culinary Assistant)
   |-- GET  /api/nutrition   --> OpenFoodFacts (Food & Barcode) / TheMealDB (Dishes)
```

---

## API Reference

> Every endpoint accepts and returns standard JSON and is available both locally under `http://localhost:5173/api/*` and in production on Vercel.

| Endpoint | Method | Request Payload / Query | Description |
| :--- | :--- | :--- | :--- |
| `/api/detect` | `POST` | `{ imageBase64, mimeType }` | Analyzes a fridge photo and returns structured ingredients with categories, quantities, and confidence scores. |
| `/api/recipes` | `POST` | `{ ingredients: string[], language }` | Generates 4 matched recipes with calories, prep time, steps, and real food photos. |
| `/api/chat` | `POST` | `{ message, recipe, available_ingredients, history, language }` | Returns contextual cooking guidance, ingredient swaps, and step instructions. |
| `/api/nutrition` | `GET` | `?mode=food|meals|random-meal&q=<term-or-barcode>` | Looks up calories/macros by food name or barcode (OpenFoodFacts), or searches/fetches random global dishes (TheMealDB). |

---

## Project Structure

> The repository separates serverless backend handlers, Redux state slices, modular workspace panels, and top-level pages for maintainability.

```text
Fridgo/
├── api/
│   ├── _gemini.js             # Shared Gemini REST client and TheMealDB helpers
│   ├── detect.js              # Fridge image ingredient detection endpoint
│   ├── recipes.js             # Matched recipe generation endpoint
│   ├── chat.js                # Culinary assistant chat endpoint
│   └── nutrition.js           # OpenFoodFacts (food/barcode) & TheMealDB proxy
├── public/
│   ├── fridge_hero_editorial.jpg
│   ├── logo.png
│   └── favicon.svg
├── src/
│   ├── App/
│   │   └── Router.jsx         # Client-side routes and 404 fallback
│   ├── Pages/
│   │   ├── Landing/LandingPage.jsx
│   │   ├── Main/DetectPage.jsx
│   │   ├── Main/NutritionPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── components/
│   │   ├── Layout.jsx         # Fixed navbar, mobile bottom sheet, footer
│   │   ├── VisionBox.jsx      # Image dropzone and scan trigger
│   │   ├── InventoryPanel.jsx # Cataloged ingredients and manual entry
│   │   ├── RecipeFeed.jsx     # Suggested recipe cards and save toggles
│   │   └── ChatBox.jsx        # Context-aware cooking assistant UI
│   ├── hooks/
│   │   ├── LanguageContext.jsx
│   │   └── ThemeContext.jsx
│   └── store/
│       ├── index.js
│       ├── inventorySlice.js
│       ├── recipesSlice.js
│       └── chatSlice.js
├── .env.example
├── vercel.json                # SPA fallback rewrites preserving /api/*
└── vite.config.js             # Local /api/* middleware + env loader
```

---

## Local Development Setup

> Running Fridgo locally requires Node.js 18 or newer. The Vite development server automatically serves both the React application and all `/api/*` endpoints in a single process.

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

> Create a `.env` file in the project root based on `.env.example` and add your free Gemini API key from Google AI Studio (`https://aistudio.google.com/apikey`). The `.env` file is excluded from Git via `.gitignore`.

```env
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
```

### 3. Start the Application

```bash
npm run dev
```

### 4. Production Build

```bash
npm run build
```

---

## Deployment on Vercel

> Fridgo is pre-configured for zero-config Vercel deployment via `vercel.json` and the `api/` directory.

1. Import the GitHub repository in Vercel.
2. Add `GEMINI_API_KEY` under **Project Settings -> Environment Variables**.
3. Deploy. All `/api/*` routes deploy as serverless functions, and all client routes (`/detect`, `/nutrition`) rewrite cleanly to `index.html`.
