# from flask import Flask
# from flask_cors import CORS
# from models import db
# from flask_jwt_extended import JWTManager

# app=Flask(__name__)
# #CORS(app, resources={r"/*": {"origins": ["http://localhost:3000", "http://127.0.0.1:3000"]}})

# CORS(app)
# app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
# app.config['JWT_SECRET_KEY'] = "_CJ-xeiclrYDkWWD4-yjWnmaLNMDdJ2A_qoWQSU-exA"


# db.init_app(app)
# jwt = JWTManager(app)

# # Import routes after db init
# from routes.auth_routes import auth_bp
# from routes.song_routes import song_bp
# from routes.playlist_routes import playlist_bp
# app.register_blueprint(auth_bp)
# app.register_blueprint(song_bp)
# app.register_blueprint(playlist_bp)

    
# @app.route("/")
# def home():
#     return "🎵 Flask Backend Running Successfully!"


# if __name__ == "__main__":
#     app.run(debug=True)

from flask import Flask
from flask_cors import CORS
from models import db
from flask_jwt_extended import JWTManager
import os

app = Flask(
    __name__,
    static_url_path='/static',
    static_folder=r"C:\Users\Namtha\OneDrive\Desktop\music_web\backend\static"
)

CORS(app, resources={r"/*": {"origins": ["http://localhost:3000", "http://127.0.0.1:3000"]}}, supports_credentials=True)


app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
app.config['JWT_SECRET_KEY'] = "_CJ-xeiclrYDkWWD4-yjWnmaLNMDdJ2A_qoWQSU-exA"

db.init_app(app)
jwt = JWTManager(app)


from routes.auth_routes import auth_bp
from routes.song_routes import song_bp
from routes.playlist_routes import playlist_bp

app.register_blueprint(auth_bp)
app.register_blueprint(song_bp)
app.register_blueprint(playlist_bp)

@app.route("/")
def home():
    return "🎵 Flask Backend Running Successfully!"

if __name__ == "__main__":
    app.run(debug=True)
