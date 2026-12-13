# BiteBliss — immersive food brand website

React + Vite website with GSAP/ScrollTrigger, Lenis smooth scrolling, and a procedural Three.js exploded burger hero.

## Run locally
1. Install Node.js 20.19+ (recommended for current Vite).
2. Open this folder in VS Code.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed by Vite.

## Build
Run `npm run build`.

## 3D hero
`src/HeroBurger.jsx` builds the burger from separate Three.js meshes: brioche top and base, patty, cheese, tomatoes, lettuce, sauce, sesame seeds, and floating droplets. The model responds to pointer movement and scroll progress. It is procedural geometry, not a scanned photorealistic GLB asset; replace individual meshes/materials with a licensed GLB model for production-grade realism.

## Notes
- Supporting food photography loads from Unsplash URLs, so an internet connection is required.
- Replace image URLs in `src/App.jsx` with licensed brand photography or exported renders for production.
- Contact and ordering links are placeholders (`hello@bitebliss.example`); connect them to your real ordering flow.
