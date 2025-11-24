# import yt_dlp
# import os

# def download_youtube_audio(youtube_url):
#     output_dir = "static/music"
#     os.makedirs(output_dir, exist_ok=True)

#     ydl_opts = {
#         'format': 'bestaudio/best',
#         'outtmpl': os.path.join(output_dir, '%(title)s.%(ext)s'),
#         'ffmpeg_location':'C:/Users/Namtha/AppData/Local/ffmpegio/ffmpeg-downloader/ffmpeg/bin',
#         'postprocessors': [
#            {  
#             'key': 'FFmpegExtractAudio',
#             'preferredcodec': 'mp3',
#             'preferredquality': '192',
#            }
#         ],
#         'postprocessor_args': [
#             '-ar', '44100'
#         ],
#         'prefer_ffmpeg': True,
#         'keepvideo': False,
#     }

#     with yt_dlp.YoutubeDL(ydl_opts) as ydl:
#         info = ydl.extract_info(youtube_url, download=True)
#         #filename = ydl.prepare_filename(info)
#         # Get correct mp3 filename
#         title = info.get('title', 'Unknown')
#         mp3_filename = os.path.join(output_dir, f"{title}.mp3")

#     artist = info.get('uploader', 'Unknown')
#     return mp3_filename, title, artist
#     # title = info.get('title', 'Unknown')
#     # artist = info.get('uploader', 'Unknown')

    
#     # return filename, title, artist



# utils.py
import os

def get_all_songs():
    """
    Reads all MP3 files from static/music and returns
    a list of song dictionaries (title, artist, URL).
    """
    music_folder = os.path.join("static", "music")
    songs = []

    # Ensure folder exists
    if not os.path.exists(music_folder):
        os.makedirs(music_folder)

    # Loop through all MP3 files
    for filename in os.listdir(music_folder):
        if filename.lower().endswith(".mp3"):
            title = os.path.splitext(filename)[0]
            artist = "Unknown"
            file_url = f"http://127.0.0.1:5000/static/music/{filename}"
            songs.append({
                "title": title,
                "artist": artist,
                "url": file_url
            })

    return songs
