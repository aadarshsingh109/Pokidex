import { Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home.tsx";
import Details from "./pages/details/Details.tsx";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/type/:type" element={<Home />} />
      <Route path="/details/:id" element={<Details />} />
    </Routes>
  );
}

export default App;
