from flask import Blueprint, jsonify, request
from models import db, Playlist, Song
import os
import hashlib
from urllib.parse import quote  #valid or not

playlist_bp = Blueprint('playlist', __name__, url_prefix='/playlists')


MUSIC_FOLDER = os.path.join("static", "music")



@playlist_bp.route("/<int:user_id>", methods=["GET"])
def get_playlists(user_id):
    playlists = Playlist.query.filter_by(user_id=user_id).all()
    return jsonify([
        {
            "id": p.id,
            "name": p.name,
            "songs": [
                {
                    "id": s.id,
                    "title": s.title,
                    "artist": s.artist,
                    "genre": s.genre,
                    "url": s.url  
                }
                for s in p.songs
            ],
        }
        for p in playlists
    ])


@playlist_bp.route("/", methods=["POST"])
def create_playlist():
    data = request.get_json()
    new_playlist = Playlist(
        name=data["name"],
        user_id=data["user_id"]
    )
    db.session.add(new_playlist)
    db.session.commit()
    return jsonify({"msg": "Playlist created!"}), 201



@playlist_bp.route("/<int:playlist_id>/add/<int:song_id>", methods=["POST"])
def playlist_add(playlist_id, song_id):
    playlist = Playlist.query.get(playlist_id)
    if not playlist:
        return jsonify({"error": "Invalid playlist"}), 404

 
    song = Song.query.get(song_id)

    if not song:
        for filename in os.listdir(MUSIC_FOLDER):
            title = os.path.splitext(filename)[0]  #title by removing file ext
            file_hash = int(hashlib.md5(filename.encode()).hexdigest(), 16) % (10**6)#md5 hashing algo
            if file_hash == song_id: 
                file_url = f"http://127.0.0.1:5000/static/music/{quote(filename)}"  #encode the url
                song = Song(title=title, artist="Unknown", genre="Unknown", url=file_url)
                db.session.add(song)
                db.session.commit()
                break

    if not song:
        return jsonify({"error": "Song not found in DB or static folder"}), 404

    if song not in playlist.songs:
        playlist.songs.append(song)
        db.session.commit()

    return jsonify({"msg": f"'{song.title}' added to '{playlist.name}'"}), 200


@playlist_bp.route("/<int:playlist_id>/remove/<int:song_id>", methods=["DELETE"])
def playlist_songremove(playlist_id, song_id):
    playlist = Playlist.query.get(playlist_id)
    song = Song.query.get(song_id)
    if not playlist or not song:
        return jsonify({"error": "Invalid playlist or song"}), 404

    if song in playlist.songs:
        playlist.songs.remove(song)
        db.session.commit()
    return jsonify({"msg": f"'{song.title}' removed from '{playlist.name}'"}), 200


# 🗑 Delete playlist
@playlist_bp.route("/<int:playlist_id>", methods=["DELETE"])
def delete_play(playlist_id):
    playlist = Playlist.query.get(playlist_id)
    if not playlist:
        return jsonify({"error": "Playlist not found"}), 404

    db.session.delete(playlist)
    db.session.commit()
    return jsonify({"msg": "Playlist deleted"}), 200
