import React, { useEffect, useState } from "react";
import API from "../services/api";
import {useNavigate} from "react-router-dom";
import "./admin.css";


function AdminDashboard() {
  const [songs, setSongs] = useState([]);
  const [newSong, setNewSong] = useState({ title: "", artist: "", genre: "" });
const navigate = useNavigate();

  useEffect(() => {
    fetchSongs();
  }, []);

  const fetchSongs = async () => {
    const res = await API.get("/songs/");
    setSongs(res.data);
  };

const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user_id");
    localStorage.removeItem("role");
    navigate("/login");
  };
  const handleAddSong = async () => {
    if (!newSong.title) return alert("Enter song title");

    try {
      await API.post("/songs/", newSong);
      alert("Song added!");
      setNewSong({ title: "", artist: "", genre: "" });
      fetchSongs();
    } catch (err) {
      alert("Failed to add song — check if file exists in static/music");
    }
  };

  const handleDelete = async (id) => {
    await API.delete(`/songs/${id}`);
    fetchSongs();
  };

  const handleEdit = async (id) => {
  const song = songs.find((s) => s.id === id);
  if (!id) {
    alert("This song is not in the database. Add it from Admin first.");
    return;
  }
  const newArtist = prompt("Enter artist:", song.artist);
  const newGenre = prompt("Enter genre:", song.genre);

  try {
    await API.put(`/songs/${id}`, { artist: newArtist, genre: newGenre });
    alert("Updated!");
    fetchSongs();
  } catch (err) {
    console.error("Error editing song:", err);
  }
  };


  return (
    <div className="admin-container">
      <button
          onClick={handleLogout}
          style={{
            backgroundColor: "#f44336",
            color: "white",
            border: "none",
            padding: "8px 12px",
            borderRadius: "5px",
            cursor: "pointer",
            float:"right",
          }}
        >
          Logout
        </button>
      <h2>SONGS STREAM...🎶🎶</h2>
      
      
        
      <div className="add-container">
        <h3>Add New Song</h3>
        <div className="add-btn">
        <input
        type="text"
          required
          value={newSong.title}
          onChange={(e) => setNewSong({ ...newSong, title: e.target.value })}
        />
        <label>Title</label>
        </div>
        <div className="add-btn">
        <input
        type="text"
          required
          value={newSong.artist}
          onChange={(e) => setNewSong({ ...newSong, artist: e.target.value })}
        />
        <label>Artist</label>
        </div>
        <div className="add-btn">
        <input
        type="text"
          required
          value={newSong.genre}
          onChange={(e) => setNewSong({ ...newSong, genre: e.target.value })}
        />
        <label>Genre</label>
        </div>
        <button className="song-btn11" onClick={handleAddSong}>Add Song</button>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Artist</th>
            <th>Genre</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {songs.map((s) => (
            <tr key={s.id}>
              <td>{s.title}</td>
              <td>{s.artist}</td>
              <td>{s.genre}</td>
              <td>
                <button className="action-btn edit-btn" onClick={() => handleEdit(s.id)}>Edit</button>{" "}
<button className="action-btn delete-btn" onClick={() => handleDelete(s.id)}>Delete</button>
               
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


export default AdminDashboard;
