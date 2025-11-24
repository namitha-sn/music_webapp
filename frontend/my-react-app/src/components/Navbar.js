import React from "react";
import { Link,useNavigate} from "react-router-dom";

function Navbar(){
    const navigate=useNavigate();
    
    const logout=()=>{
        localStorage.removeItem("token");
        localStorage.removeItem("user_id");
        navigate("/login");
    };
    return(
        <nav>
            <Link to="/dashboard">Dashboard</Link>{" "}
             <Link to="/songs" className="songs-btn">Songs</Link>{" "}
            <Link to="/playlists" className="playlist-btn">Playlists</Link>{" "} 
            <button className="logout-btn" onClick={logout}>Logout</button>
            
        </nav>
    );
}

export default Navbar;