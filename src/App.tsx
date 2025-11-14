import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Reciclagem from "./pages/Reciclagem";
import LimpezaRios from "./pages/LimpezaRios";
import EnergiaSustentavel from "./pages/EnergiaSustentavel";

function App() {
  return (
    <Router>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 lg:ml-64 w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/reciclagem" element={<Reciclagem />} />
            <Route path="/limpeza-rios" element={<LimpezaRios />} />
            <Route path="/energia-sustentavel" element={<EnergiaSustentavel />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
