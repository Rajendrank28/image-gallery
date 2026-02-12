import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Feed from "./pages/Feed";
import CreatePages from "./pages/createPages";
import About from "./pages/About";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Feed />} />   {/* ✅ feed route */}
        <Route path="/create-post" element={<CreatePages />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
};

export default App;
