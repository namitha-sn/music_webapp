import react,{useEffect,useState} from "react";
import {Link} from "react-router-dom";
import API from "../services/api";
import "./Dashboard.css";
function Dashboard() {
  const [stats, setStats] = useState({ songs: 0, playlists: 0 });
  const userId = localStorage.getItem("user_id");
  const username = localStorage.getItem("username") || "User";

  useEffect(() => {
    fetchStats();
  }, []);
   const fetchStats=async()=>{
try{
    const songsRes=await API.get("/songs/");
    const playlistsRes = await API.get(`/playlists/${userId}`);

    setStats({
        songs: songsRes.data.length,
        playlists: playlistsRes.data.length,
      });
    } catch (err) {
      console.error("Error fetching dashboard stats:", err);
}
    };
return( 
     <div className="dashboard-container">
      <h1 className="dashboard-title">BEATblitz</h1>
       <div className="stats-card">
        <div>
          <p><strong>Songs:</strong> {stats.songs}</p>
          <p><strong>Your Playlists:</strong> {stats.playlists}</p>
        </div>

<div className="actions">
          <Link to="/songs">
            <button className="action-btn">View Songs</button>
          </Link>{" "}
          <Link to="/playlists">
            <button className="action-btn">Manage Playlists</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;