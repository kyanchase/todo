# Nexus Tasks (Vite + React + TypeScript)

A small futuristic-styled todo app built with React + TypeScript and Vite. It demonstrates a clean UI, prioritized tasks, and a "Completed" subsection where finished tasks can be viewed, searched, restored, or permanently deleted.

## Quick highlights
- Complete a task: it moves out of the active list into a collapsible "Completed" section.
- Completed section: searchable, collapsible, with Restore and Delete actions.
- Tailwind utility classes are used for styling (CDN used in `index.html` for quick setup).

## Getting started
1. Install dependencies

```bash
npm install
```

2. Run development server

```bash
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Files of interest
- `src/FuturisticTodoList.tsx` — main UI and logic for todos, completed subsection, search, restore/delete actions.
- `src/App.tsx` — app entry, renders the todo component.
- `index.html` — includes Tailwind CDN for utility classes used by the UI.
- `src/index.css` and `src/App.css` — small global styles and helpers.

## Behavior notes
- Marking a task completed: click the circular toggle next to any active task; it will disappear from the active list and appear in the Completed subsection.
- Viewing completed tasks: click "Show Completed" to open the section. Use the search box to filter completed tasks by text.
- Restore: moves a completed task back into active tasks.
- Delete: permanently removes the task from the list.

## Contributing
Fixes, improvements and UI polish welcome. Please open PRs against the main branch and include a short description of the change.

## Troubleshooting
If styling looks off, ensure `index.html` still includes the Tailwind CDN script (used here for convenience). For production you may want to install Tailwind properly and remove the CDN.

## License
MIT

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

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

export default tseslint.config([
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
