import React from "react";
import {BrowserRouter,Routes,Route,useLocation} from "react-router-dom";
import Register from "./components/Register";
 import Login from "./components/Login";
import SongList from "./components/SongList";
import PlayList from "./components/Playlist";
import Dashboard from "./pages/Dashboard";
 import Navbar from "./components/Navbar";
import AdminDashboard from "./pages/AdminDashboard";


 function App() {
  return (
    <BrowserRouter>
      <MainApp />
    </BrowserRouter>
  );
}
 function MainApp() {
  const location = useLocation();
  const token = localStorage.getItem("token");
const role = localStorage.getItem("role");
  // Hide Navbar only on login/register pages
  const hideNavbar =
    location.pathname === "/login" || location.pathname === "/register"||location.pathname==="/admin";

return (
    <>
      {/* ✅ Navbar will appear only after login */}
      {!hideNavbar && token && <Navbar />}

      <Routes>
        {/* Auth routes */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {role === "admin" ? (
          <Route path="/admin" element={<AdminDashboard />} />
        ) : (
          <Route path="/dashboard" element={<Dashboard />} />
        )}
        {/* Main app routes */}
        {/* <Route path="/dashboard" element={<Dashboard />} /> */}
         <Route path="/songs" element={<SongList />} />
        <Route path="/playlists" element={<PlayList />} /> 
      </Routes>
    </>
  );
}

export default App;