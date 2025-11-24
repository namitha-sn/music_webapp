import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./SongList.css";

function SongList() {
  const [songs, setSongs] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(null);

  useEffect(() => {
    fetchSongs();
  }, []);

  const fetchSongs = async () => {
    try {
      const res = await API.get("/songs/");
      setSongs(res.data);
    } catch (err) {
      console.error("Error fetching songs:", err.message);
    }
  };

  const handlePlaySong = (index) => {
    setCurrentIndex(index);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < songs.length - 1 ? prev + 1 : 0));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : songs.length - 1));
  };

  return (
    <div className="song-page">
      <h2>🎵 Songs</h2>
      {songs.length === 0 ? (
        <p>No songs available.</p>
      ) : (
        songs.map((song, index) => (
          <div
            key={song.id}
            className="song-card"
            onClick={() => handlePlaySong(index)}
          >
            <div>
              <div className="song-title">{song.title}</div>
              <div className="song-artist">{song.artist || "Unknown Artist"}</div>
            </div>
            <span>▶️</span>
          </div>
        ))
      )}

      
      {currentIndex !== null && (
        <div className="music-player">
          <div className="player-info">
            <strong>{songs[currentIndex].title}</strong>
            <small>{songs[currentIndex].artist || "Unknown Artist"}</small>
          </div>
       <div className="player-container">
        
          <div className="player-controls">
            <button onClick={handlePrev}>⏮️</button>
            <button
              onClick={() => {
                const audio = document.getElementById("audio-player");
                if (audio.paused) audio.play();
                else audio.pause();
              }}
            >
              ⏯️
            </button>
            <button onClick={handleNext}>⏭️</button>
          </div>

          <audio
            id="audio-player"
            className="audio-player"
            controls
            autoPlay
            onEnded={handleNext}
            src={songs[currentIndex].url}
          ></audio>
        </div>
        </div>
        
      )}
    </div>
  );
}

export default SongList;
