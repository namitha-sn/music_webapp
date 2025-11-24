import React, { useState, useEffect, useRef } from "react";
import API from "../services/api";
import "./playList.css";

function Playlist() {
  const [playlists, setPlaylists] = useState([]);
  const [songs, setSongs] = useState([]);
  const [newPlaylistName, setNewPlaylistName] = useState("");
  const [currentSong, setCurrentSong] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
const [searchQuery, setSearchQuery] = useState("");
  const userId = localStorage.getItem("user_id");

  const audioRef = useRef(null);

  useEffect(() => {
    fetchSongs();
    fetchPlaylists();
  }, []);

  const fetchSongs = async () => {
    const res = await API.get("/songs/");
    setSongs(res.data);
  };
const filteredSongs = songs.filter(song =>
  song.title.toLowerCase().includes(searchQuery.toLowerCase())
);
  const fetchPlaylists = async () => {
    const res = await API.get(`/playlists/${userId}`);
    setPlaylists(res.data);
  };

  const handleCreatePlaylist = async () => {
    if (!newPlaylistName.trim()) return alert("Enter a playlist name");

    await API.post("/playlists/", { name: newPlaylistName, user_id: userId });
    setNewPlaylistName("");
    fetchPlaylists();
  };

  const handleAddSong = async (playlistId, songId) => {
    await API.post(`/playlists/${playlistId}/add/${songId}`);
    fetchPlaylists();
  };

  const handleRemoveSong = async (playlistId, songId) => {
    await API.delete(`/playlists/${playlistId}/remove/${songId}`);
    fetchPlaylists();
  };
const handleDeletePlaylist = async (playlistId) => {
  if (!window.confirm("Delete this playlist?")) return;
  await API.delete(`/playlists/${playlistId}`);
  fetchPlaylists();
};
  const playSong = (song) => {
    setCurrentSong(song);
    setTimeout(() => audioRef.current.play(), 100);
  };

  const playNext = () => {
    const allSongs = playlists.flatMap((p) => p.songs);
    const index = allSongs.findIndex((s) => s.id === currentSong.id);
    setCurrentSong(allSongs[(index + 1) % allSongs.length]);
  };

  const playPrev = () => {
    const allSongs = playlists.flatMap((p) => p.songs);
    const index = allSongs.findIndex((s) => s.id === currentSong.id);
    setCurrentSong(allSongs[(index - 1 + allSongs.length) % allSongs.length]);
  };
  

  return (
  <div className="playlist-page">
    <h2>My Playlists</h2>

    <div className="create-playlist">
      <input
      className="create-input"
        placeholder="New Playlist Name"
        value={newPlaylistName}
        onChange={(e) => setNewPlaylistName(e.target.value)}
      />
      <button className="create-btn" onClick={handleCreatePlaylist}>Create</button>
    </div>

    {playlists.length === 0 ? (
      <p>No playlists yet</p>
    ) : (
      playlists.map((playlist) => (
        <div key={playlist.id} className="playlist-card">
         
          <div className="playlist-header">
             <button
            className="search-btn"
            onClick={() => setSearchOpen(playlist.id)}
          >
            🔍 Search 
          </button>
            <h3>{playlist.name}</h3>
            <button onClick={() => handleDeletePlaylist(playlist.id)}>🗑</button>
          </div>
            
          {playlist.songs.length === 0 ? (
            <p>No songs added</p>
          ) : (
            playlist.songs.map((song) => (
              <div className="song-row" key={song.id}>
                <div>
                  <strong>{song.title}</strong>
                  <div className="artist">{song.artist}</div>
                </div>

                <button className="play-btn" onClick={() => playSong(song)}>▶️</button>
                <button className="remove-btn" onClick={() => handleRemoveSong(playlist.id, song.id)}>❌</button>
              </div>
            ))
          )}

          
          {/* <button
            className="search-btn"
            onClick={() => setSearchOpen(playlist.id)}
          >
            🔍 Search 
          </button> */}
        </div>
      ))
    )}

    
    {searchOpen && (
      <div className="modal">
        <div className="modal-content">
          <button className="close-btn" onClick={() => setSearchOpen(null)}>✖</button>
          <h3>Add Songs to Playlist</h3>

          <input
            placeholder="Search songs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-box"
          />

          <div className="search-results">
            {filteredSongs.length === 0 && <p>No matching songs</p>}

            {filteredSongs.map((song) => (
              <div className="song-row" key={song.id}>
                <div>
                  <strong>{song.title}</strong>
                  <div className="artist">{song.artist}</div>
                </div>

                <button
                  className="play-btn"
                  onClick={() => handleAddSong(searchOpen, song.id)}
                >
                  Add
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    )}

    {/* Music Player */}
    {currentSong && (
      <div className="music-player">
        <div>
          <strong>{currentSong.title}</strong>
          <small style={{ display: "block", color: "#aaa" }}>
            {currentSong.artist}
          </small>
        </div>

        <div className="controls">
          <button onClick={playPrev}>⏮</button>
          <button
            onClick={() =>
              audioRef.current.paused
                ? audioRef.current.play()
                : audioRef.current.pause()
            }
          >
            ⏯
          </button>
          <button onClick={playNext}>⏭</button>
        </div>

        <audio
          ref={audioRef}
          src={currentSong.url}
          onEnded={playNext}
          className="audio-bar"
          controls
          autoPlay
        ></audio>
      </div>
    )}
  </div>
);
}

export default Playlist;
