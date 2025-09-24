# JoyNews - Ghana News Portal

A modern news portal for Ghana built with React, TypeScript, and Vite.

## Features

- Latest news from Ghana with categories including Politics, Business, Sports, and more
- Dark mode support
- Responsive design for all devices
- Live TV and radio streaming
- Search functionality
- Newsletter subscription

## API Integration

This project uses the GNews API to fetch real Ghana news. Follow these steps to set up the API:

1. Sign up for a free API key at [GNews API](https://gnews.io/)
2. After registration, copy your API key
3. Open `src/services/newsApi.ts`
4. Replace `YOUR_API_KEY` with your actual GNews API key:

```typescript
// Replace this:
const API_KEY = 'YOUR_API_KEY';

// With your actual API key:
const API_KEY = '1a2b3c4d5e6f7g8h9i0j';
```

### API Limitations

The free tier of GNews API has the following limitations:
- 100 requests per day
- Limited historical data
- Maximum of 10 results per request

For production use, consider upgrading to a paid plan.

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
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
