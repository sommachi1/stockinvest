import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home"
import Navbar from "./components/Navbar"; 

function App() {
  return (
    <BrowserRouter>
      <Routes>   
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Navbar />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
