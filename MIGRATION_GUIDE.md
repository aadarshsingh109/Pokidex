# AsyncThunk → RTK Query Migration Guide

## What Was Changed

This document explains the migration from **Redux AsyncThunk** (the old way) to **RTK Query** (the modern way) for fetching Pokémon data in the Pokidex project.

---

## Quick Summary of All Changed Files

| File | What Changed |
|------|-------------|
| `src/services/request/request.ts` | No new endpoints added — the 4 existing RTK Query endpoints were already enough |
| `src/services/urls/urls.ts` | Updated pokemon limit from 1024 to 1302 |
| `src/setup/store.ts` | Removed asyncThunk reducer (`typeMapReducer`) from the Redux store |
| `src/App.tsx` | Removed manual `dispatch()` calls for fetching data on startup |
| `src/components/hero/Hero.tsx` | Uses `useGetPokemonByTypeQuery` for type filtering instead of the old typeMap |
| `src/components/hero/PokemonCard.tsx` | Fetches its own types via `useGetPokemonByIdQuery` instead of receiving them from a typeMap |
| `src/pages/details/Details.tsx` | Uses `useGetPokemonByTypeQuery` for weaknesses and related pokemon |
| `src/pages/home/Home.tsx` | Removed unused `filterType` prop passing |
| `src/services/asyncThunk/` | **Entire folder deleted** (allData.ts, idData.ts, mapType.ts) |

---

## Understanding the Problem: Why Replace AsyncThunk?

### What is AsyncThunk?

`createAsyncThunk` is a Redux Toolkit utility that lets you write async logic (like API calls) and dispatch the results into a Redux store. It works, but it requires a LOT of boilerplate code:

1. You write the async function with `createAsyncThunk`
2. You create a slice with `createSlice` to store the data
3. You handle 3 separate cases: `pending`, `fulfilled`, `rejected` inside `extraReducers`
4. You register the reducer in the store
5. You dispatch the thunk manually (usually inside `useEffect`)
6. You read the data from the store using `useSelector`

That's **6 steps** just to fetch some data from an API.

### What is RTK Query?

RTK Query is built right into Redux Toolkit. It automates ALL of those 6 steps. With RTK Query:

1. You define an **endpoint** (just the URL pattern)
2. You call a **hook** in your component (like `useGetAllPokemonQuery()`)

That's it. **2 steps**. RTK Query handles loading states, error states, caching, and re-fetching automatically.

---

## File-by-File Breakdown

### 1. `src/services/request/request.ts` — The RTK Query API (No Changes Needed!)

The project already had 4 RTK Query endpoints defined:

- `getAllPokemon` — fetches the full list of 1302 pokemon
- `getPokemonById` — fetches one pokemon's full data (types, stats, sprites, etc.)
- `getPokemonByType` — fetches all pokemon of a given type + damage relations
- `getPokemonSpecies` — fetches species data (description, category, gender)

These 4 endpoints cover everything. The old asyncThunk code had a custom `getTypeMap` that fetched all 18 types and built a reverse lookup — but that's unnecessary because:

- **For filtering by type** (Hero.tsx): `getPokemonByType("fire")` directly gives you all fire-type pokemon
- **For type badges on cards** (PokemonCard.tsx): `getPokemonById(id)` includes the pokemon's types in the response
- **For weaknesses** (Details.tsx): `getPokemonByType("fire")` includes `damage_relations.double_damage_from`

No need for a giant preloaded map when each endpoint already gives you what you need.

---

### 2. `src/services/urls/urls.ts` — Updated Pokemon Limit

```diff
-getAllPokemon: 'pokemon?limit=1024',
+getAllPokemon: 'pokemon?limit=1302',
```

**Why?** The old asyncThunk was fetching 1302 Pokémon but the RTK Query endpoint was only configured for 1024. Updated to 1302 to match the original behavior and include all pokemon.

---

### 3. `src/setup/store.ts` — Cleaned Up the Redux Store

**Before:**
```typescript
import typeMapReducer from "../services/asyncThunk/mapType.ts";

reducer: {
  flex: isFlex,
  search: searchSlice,
  types: typeMapReducer,              // asyncThunk reducer
  category: categorySlice,
  [pokemonApi.reducerPath]: pokemonApi.reducer,
},
```

**After:**
```typescript
reducer: {
  flex: isFlex,
  search: searchSlice,
  category: categorySlice,
  [pokemonApi.reducerPath]: pokemonApi.reducer,
},
```

**What changed:** The `types: typeMapReducer` line was removed. This was the Redux slice that stored the type map data from the asyncThunk.

**Why it still works:** RTK Query stores its cached data inside `pokemonApi.reducer`. When you call any RTK Query hook, it automatically caches the result inside this reducer. You don't need separate slices for API data.

**The `pokemonApi.middleware`** was already set up (it was there before). This middleware is what makes RTK Query's automatic caching, polling, and refetching work.

---

### 4. `src/App.tsx` — Removed Manual Dispatching

**Before:**
```typescript
import { useEffect } from "react";
import { useAppDispatch } from "./setup/store.ts";
import { fetchAllPokemon } from "./services/asyncThunk/allData.ts";
import { fetchTypeMap } from "./services/asyncThunk/mapType.ts";

function App() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchAllPokemon());
    dispatch(fetchTypeMap());
  }, [dispatch]);
  // ...
}
```

**After:**
```typescript
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/type/:type" element={<Home />} />
      <Route path="/details/:id" element={<Details />} />
    </Routes>
  );
}
```

**What changed:** The `useEffect`, `useAppDispatch`, and both asyncThunk imports were completely removed.

**Why?** With asyncThunk, you had to manually tell Redux "go fetch this data" using `dispatch()`. You'd typically do this once when the app loads (inside a `useEffect` in `App.tsx`).

With RTK Query, fetching is **declarative** — it happens automatically when a component that uses a query hook first renders. When `Hero.tsx` renders and calls `useGetAllPokemonQuery()`, the data is fetched automatically. No `dispatch()` needed.

This also means data is only fetched when it's actually needed (when the component appears on screen), not eagerly on app startup.

---

### 5. `src/components/hero/Hero.tsx` — Type Filtering with `getPokemonByType`

**Before (old asyncThunk approach):**
```typescript
const typeMap = useAppSelector((state) => state.types.typeMap);

// filtering
return allData.filter((p) => typeMap[p.name]?.includes(type.toLowerCase()));
```

The old approach preloaded a giant object mapping every pokemon to its types, then filtered the full list by checking each pokemon's types in that object.

**After (RTK Query approach):**
```typescript
const { data: typeData } = useGetPokemonByTypeQuery(type!, {
  skip: !hasTypeFilter,
});

const typePokemonNames = useMemo(() => {
  if (!typeData) return new Set<string>();
  return new Set(typeData.pokemon.map((p) => p.pokemon.name));
}, [typeData]);

// filtering
return allData.filter((p) => typePokemonNames.has(p.name));
```

**How it works now:**

1. When the user clicks a type button (e.g., "Fire"), the URL changes to `/type/fire`
2. `useGetPokemonByTypeQuery("fire")` automatically fires and fetches `https://pokeapi.co/api/v2/type/fire`
3. The response contains a list of all fire-type pokemon
4. We build a `Set` of those pokemon names for fast lookup
5. We filter the full pokemon list by checking if each name is in the Set

**Why a `Set`?** A `Set` has O(1) lookup time (instant), while an array's `.includes()` is O(n) (checks every element). With 100+ pokemon per type, this makes filtering faster.

**The `skip` option:** When `type` is undefined (user is on the home page with no filter), we skip the query entirely — no unnecessary API call.

---

### 6. `src/components/hero/PokemonCard.tsx` — Self-Fetching Types

**Before:**
```typescript
// types were passed down from Hero via the typeMap
const PokemonCard = ({ name, url, types }: PokemonCardProps) => {
  const mappedTypes = (types ?? []).map((t) => ({
    name: t,
    color: typeColors[t] ?? "bg-gray-400",
  }));
  // ...
};
```

**After:**
```typescript
const PokemonCard = ({ name, url, types }: PokemonCardProps) => {
  const { data } = useGetPokemonByIdQuery(id);

  const resolvedTypes = types ?? data?.types.map((t) => t.type.name) ?? [];
  const mappedTypes = resolvedTypes.map((t) => ({
    name: t,
    color: typeColors[t] ?? "bg-gray-400",
  }));
  // ...
};
```

**What changed:** Each PokemonCard now fetches its own pokemon data using `useGetPokemonByIdQuery(id)`. The response includes the pokemon's types, so we extract them.

**If `types` are passed as a prop** (e.g., from a parent that already knows the types), it uses those instead — no wasted API call.

**Won't this make too many API calls?** No, because:
- Only 20 cards are visible per page (pagination), so only 20 calls
- RTK Query **caches** every response. When you click a card to view its details, `useGetPokemonByIdQuery(id)` is called again in `Details.tsx` — but RTK Query returns the cached data instantly, no second API call
- When you navigate back, the cards don't re-fetch either — still cached

---

### 7. `src/pages/details/Details.tsx` — Weaknesses & Related Pokemon

**Before:**
```typescript
const weaknesses: { name: string; color: string }[] = [];
const relatedPokemon: RelatedPokemon[] = [];
```

Weaknesses and related pokemon were just empty arrays — never actually populated.

**After:**
```typescript
const { data: typeData } = useGetPokemonByTypeQuery(primaryTypeName, {
  skip: !primaryTypeName,
});

const weaknesses = typeData?.damage_relations?.double_damage_from?.map((t) => ({
  name: t.name,
  color: typeColors[t.name] ?? "bg-gray-400",
})) ?? [];

const relatedPokemon = typeData?.pokemon
  ?.filter((p) => p.pokemon.name !== data.name)
  .slice(0, 4)
  .map((p) => p.pokemon) ?? [];
```

**What changed:**
1. **weaknesses:** Now actually populated! `getPokemonByType` returns `damage_relations.double_damage_from` which lists types that deal 2x damage. For a fire-type pokemon, this would be water, ground, rock.
2. **relatedPokemon:** Also populated! Same endpoint returns all pokemon of that type. We filter out the current pokemon and take the first 4.

**The `skip` option:** `skip: !primaryTypeName` tells RTK Query "don't run this query until we know the pokemon's primary type". The primary type comes from `getPokemonById`, which hasn't loaded yet on the first render.

---

### 8. Deleted `src/services/asyncThunk/` (Entire Folder)

Three files were removed:

- **`allData.ts`** — `fetchAllPokemon` thunk + `allPokemonSlice` reducer → Replaced by `useGetAllPokemonQuery()`
- **`idData.ts`** — `fetchPokemonDetails` thunk + `detailsSlice` reducer → Was never actually imported by any component (Details.tsx was already using RTK Query)
- **`mapType.ts`** — `fetchTypeMap` thunk + `typeMapSlice` reducer → No longer needed — `useGetPokemonByTypeQuery` handles filtering, `useGetPokemonByIdQuery` handles type badges

---

## How RTK Query Caching Works

One thing you might worry about: "If `useGetPokemonByIdQuery(25)` is called in PokemonCard AND in Details.tsx, won't it fetch twice?"

**No.** This is the power of RTK Query's caching:

1. PokemonCard renders and calls `useGetPokemonByIdQuery(25)` (Pikachu)
2. RTK Query makes the API call and caches the result
3. User clicks the card → Details.tsx renders and calls `useGetPokemonByIdQuery(25)` again
4. RTK Query sees "I already have data for pokemon 25 cached" and returns it instantly — **no second API call**

This means browsing through pokemon cards actually **preloads** the detail pages!

---

## Before vs After: How Data Flows

### Before (AsyncThunk)
```
App.tsx useEffect
  → dispatch(fetchAllPokemon())
    → createAsyncThunk makes fetch() call
      → allPokemonSlice.extraReducers handles pending/fulfilled/rejected
        → Data stored in Redux store at state.allPokemon
          → Hero.tsx reads it with useAppSelector(state => state.allPokemon.list)
```

### After (RTK Query)
```
Hero.tsx
  → useGetAllPokemonQuery()
    → RTK Query automatically fetches, caches, and returns { data, isLoading, error }
```

The entire chain is reduced to a single hook call.

---

## Key Concepts for Beginners

### What is a "hook"?
A hook is a special function in React that starts with `use`. Hooks like `useGetAllPokemonQuery()` let you "hook into" React features. When you call this hook, it tells RTK Query to fetch data and gives you the result. The component automatically re-renders when the data arrives.

### What is `skip`?
The `skip` option tells RTK Query "don't run this query". This is useful when a query depends on data from another query. For example, you can't fetch type data until you know what type the Pokémon is.

### What is `baseQuery`?
This is the configuration that tells RTK Query the base URL for all API calls. Instead of writing `https://pokeapi.co/api/v2/pokemon/1` every time, you configure `baseUrl: 'https://pokeapi.co/api/v2/'` once and then just pass `pokemon/1`.

### What is `reducerPath` and `middleware`?
RTK Query needs a place to store its cached data in the Redux store. `reducerPath: "pokemonApi"` tells it what key to use. The `middleware` is what powers the automatic caching and refetching behavior — without it, RTK Query would just be a fancy fetch wrapper.

### What is a `Set`?
A `Set` is a JavaScript data structure that stores unique values. Its main advantage over arrays is speed — checking if a value exists in a Set (`set.has(value)`) is instant, while checking in an array (`array.includes(value)`) gets slower as the array grows. We use it in Hero.tsx to quickly check if a pokemon belongs to the selected type.
