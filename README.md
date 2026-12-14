# Elementa — High-definition React Periodic Table

A responsive, interactive periodic table built with React 18 and Vite. Includes all 118 elements, category colors, search, family filtering, table/list views, and an element detail panel.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The production website is generated in `dist/`.

## Features
- All 118 elements with atomic number, symbol, name, atomic mass, group, period, category, electron configuration and a short summary.
- Search by element name, symbol, atomic number or family.
- Filter by element family using the dropdown or colored legend.
- Responsive periodic-table layout with separate lanthanide and actinide rows.
- List view for small screens and quick browsing.
- Click any element to open its information panel.
- Explicit React imports are used, so the project does not depend on a global `React` variable.

## Project structure
```text
periodic-table-react/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── public/
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    └── data/
        └── elements.js
```

Element masses and electron configurations are presented as reference data; bracketed masses indicate representative mass numbers for elements without stable isotopes. Some superheavy-element properties are not fully established.
