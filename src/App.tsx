import { Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home.tsx";
import Details from "./pages/details/Details.tsx";
import "./App.css";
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
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/type/:type" element={<Home />} />
      <Route path="/details/:id" element={<Details />} />
    </Routes>
  );
}

export default App;
