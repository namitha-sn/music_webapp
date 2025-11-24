from flask import Blueprint, request, jsonify
from flask_bcrypt import Bcrypt
from flask_jwt_extended import create_access_token
from models import db, User

auth_bp = Blueprint('auth', __name__, url_prefix="/auth")
bcrypt = Bcrypt()

@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json()
    username = data.get("username")
    password = bcrypt.generate_password_hash(data.get("password")).decode("utf-8")
    
    # Check if username already exists
    if User.query.filter_by(username=username).first():
        return jsonify({"msg": "User already exists"}), 400

    # Check if there is already an admin
    admin_exists = User.query.filter_by(role="admin").first()

    # If admin exists, force role = "user"
    role = data.get("role", "user")
    if admin_exists:
        role = "user"  # prevent new admin creation

    new_user = User(username=username, password=password, role=role)
    db.session.add(new_user)
    db.session.commit()

    return jsonify({"msg": f"Registered successfully as {role}!"}), 201

@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    user = User.query.filter_by(username=data["username"]).first()

    if user and bcrypt.check_password_hash(user.password, data["password"]):
        token = create_access_token(identity=user.id)
        return jsonify({
            "token": token,
            "user_id": user.id,
            "role": user.role     
        }), 200

    return jsonify({"msg": "Invalid credentials"}), 401



