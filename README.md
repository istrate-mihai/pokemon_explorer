# PokéExplorer

A multi-page Pokémon browsing app built with React 18 + TypeScript, featuring global favourites state, client-side routing, and performance optimisation patterns.

Built as the **Tier 3 exercise** in a structured 4-tier React learning path — progressing from zero to production-ready across fundamentals, async data, state management, and full production deployment.

🔗 **Live demo:** [your-netlify-url]

![PokéExplorer](pokemon_explorer.png)

---

## Learning Path Context

This project is part of a deliberate methodology for mastering each technology from scratch to production, mirroring the same approach used previously to master Vue.js + Laravel.

| Tier | Focus | Project |
|------|-------|---------|
| 1 | React fundamentals, TypeScript, component architecture | Job Tracker |
| 2 | `useEffect`, API fetching, custom hooks, multi-file structure | Weather Dashboard |
| **3** | **React Router v6, Context + Reducer, memo, performance** | **PokéExplorer ← you are here** |
| 4 | Zustand, React Query, auth, forms, full production app | ExpenseFlow / CollabBoard |

---

## Features

- Browse the first 50 Pokémon fetched from the public PokéAPI
- Search / filter by name (client-side, instant)
- View full detail page per Pokémon — types, base stats, height, weight
- Add / remove favourites from any page (list, detail, favourites page)
- Live favourite count badge in the navbar
- Fully typed with TypeScript throughout
- Deployed on Netlify with automatic deploys on push

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| TypeScript | Static typing |
| React Router v6 | Client-side routing |
| Context API + useReducer | Global favourites state |
| React.memo + useMemo + useCallback | Performance optimisation |
| Vite | Build tool & dev server |
| Netlify | Hosting + CI/CD |
| PokeAPI | Data source (free, no auth) |

---

## Project Structure

```
src/
├── App.tsx                        # Router + Provider setup
├── main.tsx                       # Entry point
├── index.css                      # Global styles
│
├── types/
│   └── pokemon.ts                 # All TypeScript interfaces
│
├── context/
│   └── FavouritesContext.tsx      # useContext + useReducer global state
│
├── hooks/
│   ├── usePokemonList.ts          # Fetches list of 50 Pokémon
│   └── usePokemon.ts              # Fetches single Pokémon detail
│
├── pages/
│   ├── ListPage.tsx               # "/" — browse + search
│   ├── DetailPage.tsx             # "/pokemon/:name" — detail view
│   └── FavouritesPage.tsx        # "/favourites" — saved Pokémon
│
└── components/
    ├── Navbar.tsx                 # Navigation + live badge count
    └── PokemonCard.tsx            # Memoised card component
```

---

## Key Concepts Demonstrated

### React Router v6
Three pages wired up with `BrowserRouter`, `Routes`, and `Route`. The detail page uses `useParams` to read the Pokémon name from the URL:

```tsx
const { name } = useParams<{ name: string }>();
```

A `public/_redirects` file ensures Netlify serves `index.html` for all routes, so deep links and page refreshes work correctly.

### Context + useReducer
Global favourites state lives in `FavouritesContext`. Instead of `useState`, a reducer handles all state transitions via explicit typed actions:

```ts
type Action =
  | { type: 'ADD';    payload: FavouritePokemon }
  | { type: 'REMOVE'; payload: string };
```

This makes every state change traceable and predictable — the same mental model as Redux, but with no external dependency.

### Performance Patterns
- `React.memo` on `PokemonCard` — prevents all 50 cards from re-rendering when one favourite changes
- `useMemo` on the filtered list — search filtering only recomputes when `pokemonList` or `searchTerm` actually change
- `useCallback` on toggle handlers passed as props — stable references so memo'd children don't re-render unnecessarily
- `AbortController` in both hooks — cancels in-flight requests when the component unmounts or dependencies change

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
git clone https://github.com/istrate-mihai/pokemon-explorer.git
cd pokemon-explorer
npm install
npm run dev
```

App runs at `http://localhost:5173`.

### Build for production

```bash
npm run build
npm run preview
```

---

## API Reference

All data comes from the free [PokéAPI](https://pokeapi.co/) — no API key required.

| Endpoint | Used for |
|---|---|
| `GET /api/v2/pokemon?limit=50` | Fetch the first 50 Pokémon names + URLs |
| `GET /api/v2/pokemon/{name}` | Fetch full detail for a single Pokémon |

Sprites are resolved from the official PokéAPI GitHub sprite repository using the numeric ID extracted from each Pokémon's URL.

---

## Deployment

Hosted on **Netlify** with continuous deployment from the `main` branch.

Every `git push` to `main` triggers an automatic build and deploy. The `public/_redirects` file handles client-side routing so React Router works correctly on Netlify:

```
/*    /index.html   200
```

---

## Author

**Mihai** — Full-stack developer based in Brașov, Romania.
PHP/Laravel + Vue.js background, actively expanding into the MERN stack.

[LinkedIn](https://linkedin.com/in/mihai-septimius-istrate) · [GitHub](https://github.com/istrate-mihai)
