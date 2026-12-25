# Horus Guide

Smart tourism guide for Egypt — graduation project rebuilt with Vite + React.

Upload or photograph a landmark, and AI image recognition (prediction service)
identifies it, with a description you can read or listen to.

## Run locally

```bash
npm install
npm run dev
```

Open the link shown in the terminal, usually http://localhost:5173

## Prediction API

Copy `.env.example` to `.env` and set your prediction service URL:

```
VITE_PREDICTION_API_URL=https://horus-project.onrender.com/predect
```

The frontend sends a POST request with JSON `{ "image": "<base64>" }`
and expects `{ "name": "...", "score": 0.95 }` back.

## Project structure

```
src/
├── components/   Header, Footer, PlaceCard
├── pages/        Home, Recognize, Places, About, Contact
├── data/         places.js — places, tourism types, founders
├── services/     prediction.js — image recognition API
└── styles/       index.css
```

## Push to GitHub

```bash
git init
git add .
git commit -m "Horus Guide"
git branch -M main
git remote add origin https://github.com/MohamedKhalid60/Horus-Guide.git
git push -u origin main
```

`node_modules`, `dist`, `.env`, and video files are ignored via `.gitignore`,
so the repo stays small.
