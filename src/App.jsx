import React from "react";
import Login from "./components/auth/Login";
import Navbar from "./components/common/Navbar";
import { BrowserRouter, Routes,Route } from "react-router-dom";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        {/* Components outside <Routes> stay visible on every page */}
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
