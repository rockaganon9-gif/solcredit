# SOLCREDIT

Application React + Bootstrap avec API Node.js.

## Installation

```powershell
npm install
npm run dev
```

Ouvrir `http://localhost:5173`. L’API est disponible sur `http://localhost:3001`.

## Modifier les textes

- Le balisage de la page (JSX, proche du HTML) et les sections sont dans `src/App.jsx`.
- Les textes traduits et les options de langue sont dans `src/locales.js`.
- `index.html` est seulement le point d’entrée React; le contenu du site ne s’y trouve pas.

## Production

```powershell
npm run build
npm start
```

Le serveur Node sert le frontend construit depuis le dossier `dist`.
