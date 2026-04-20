# Nutrition Tracker App

A simple React + TypeScript app for tracking nutrition data.

## Features

- View list of nutrition records
- Add new nutrition entries
- Delete existing entries
- Displays total calories

## Tech Stack

- React 19
- TypeScript
- Material-UI
- Axios for API calls
- JSON Server for mock backend

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the JSON Server (backend):
   ```bash
   npx json-server --watch nutrition.json --port 3001
   ```

3. Start the React app (frontend):
   ```bash
   npm run dev
   ```

4. Open http://localhost:5173 in your browser.

## API Endpoints

- GET /nutrition - Fetch all nutrition records
- POST /nutrition - Add a new record
- DELETE /nutrition/:id - Delete a record by ID

## Project Structure

```
src/
├── components/
│   ├── NutritionList.tsx
│   ├── NutritionItem.tsx
│   └── AddNutrition.tsx
├── services/
│   └── api.ts
├── App.tsx
└── main.tsx
```
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
