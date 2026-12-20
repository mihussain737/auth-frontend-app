import React from "react";
import Login from "./components/auth/Login";
import Navbar from "./components/common/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PublicRoutes from "./routes/PublicRoutes";
import ProtectedRoutes from "./routes/ProtectedRoutes";
import Dashboard from "./components/Pages/Dashboard";
import { Toaster } from "react-hot-toast";
import MyTracker from "./components/Pages/Tracker/MyTracker";
import Football from "./components/Pages/Football/Football";
import Signup from "./components/auth/Signup";

const App = () => {
  return (
    <div>
      <BrowserRouter>
     
        <Navbar />
         <Toaster
          position="top-center"
          toastOptions={{
            duration: 2000,
          }}
        />
        <Routes>
          <Route path="/football" element={<Football />} />
          <Route element={<PublicRoutes />}>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} ></Route>
            <Route path="*" element={<Login />} ></Route>
             
          </Route>

          <Route element={<ProtectedRoutes />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/myTracker" element={<MyTracker />} />
            {/* <Route path="/football" element={<Football />} /> */}
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
