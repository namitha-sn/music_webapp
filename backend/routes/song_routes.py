from flask import Blueprint, jsonify, request
from models import db, Song
import os
import hashlib
from urllib.parse import quote

song_bp = Blueprint('song', __name__, url_prefix='/songs')

MUSIC_FOLDER = r"C:\Users\Namtha\OneDrive\Desktop\music_web\backend\static\music"#r \ as literals not escape seq

@song_bp.route("/", methods=["GET"])
def get_songs():
    try:
        db_songs = Song.query.all()
        db_song_list = [
            {
                "id": s.id,
                "title": s.title,
                "artist": s.artist,
                "genre": s.genre,
                "url": s.url
            }
            for s in db_songs
        ]

        folder_songs = []
        if os.path.exists(MUSIC_FOLDER):
            for filename in sorted(os.listdir(MUSIC_FOLDER)):
                if filename.lower().endswith(".mp3"):
                    title = os.path.splitext(filename)[0]
                    file_url = f"http://127.0.0.1:5000/static/music/{quote(filename)}"
                    full_path = os.path.join(MUSIC_FOLDER, filename)
                    if not os.path.exists(full_path):
                        continue
                    folder_songs.append({
                        "title": title,
                        "artist": "Unknown",
                        "genre": "Unknown",
                        "url": file_url
                    })

        #static songs to DB
        for fsong in folder_songs:
            existing = Song.query.filter_by(title=fsong["title"]).first()
            if not existing:
                new_song = Song(
                    title=fsong["title"],
                    artist=fsong["artist"],
                    genre=fsong["genre"],
                    url=fsong["url"]
                )
                db.session.add(new_song)
        db.session.commit()

        # Reload all songs from DB
        all_songs = Song.query.all()
        return jsonify([
            {
                "id": s.id,
                "title": s.title,
                "artist": s.artist,
                "genre": s.genre,
                "url": s.url
            }
            for s in all_songs
        ])

    except Exception as e:
        print("Error in get_songs():", e)
        return jsonify({"error": str(e)}), 500


# Update song (either DB or static file)
@song_bp.route("/<int:song_id>", methods=["PUT"])
def update_song(song_id):
    data = request.get_json()

    # Try updating DB song first
    song = Song.query.get(song_id)
    if song:
        song.artist = data.get("artist", song.artist)
        song.genre = data.get("genre", song.genre)
        db.session.commit()
        return jsonify({"msg": "Song updated in database"}), 200

    # If not found in DB, maybe it’s a static song
    all_files = os.listdir(MUSIC_FOLDER)
    for filename in all_files:
        fake_id = hash(filename) % 1000000
        if fake_id == song_id:
            title = os.path.splitext(filename)[0]
           
            return jsonify({
                "msg": f"Updated metadata for static song '{title}' (not saved permanently)",
                "artist": data.get("artist", "Unknown"),
                "genre": data.get("genre", "Unknown")
            }), 200

    return jsonify({"error": " Song not found"}), 404
