from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required

from utils.jwt_utils import get_current_user

from services.auth_service import (
    register_user,
    login_user,
    get_user_profile,
    change_user_password
)


auth_bp = Blueprint(
    "auth",
    __name__,
    url_prefix="/api/auth"
)


@auth_bp.route(
    "/register",
    methods=["POST"]
)
def register():

    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    if not name or not email or not password:

        return jsonify({
            "message": "All fields are required"
        }), 400

    user = register_user(
        name,
        email,
        password
    )

    if not user:

        return jsonify({
            "message": "Email already exists"
        }), 409

    return jsonify({

        "message": "User registered successfully",

        "user": {

            "id": user.id,
            "name": user.name,
            "email": user.email

        }

    }), 201


@auth_bp.route(
    "/login",
    methods=["POST"]
)
def login():

    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    result = login_user(
        email,
        password
    )

    if not result:

        return jsonify({
            "message": "Invalid email or password"
        }), 401

    return jsonify(result), 200


@auth_bp.route(
    "/profile",
    methods=["GET"]
)
@jwt_required()
def profile():

    user_id = get_current_user()

    user = get_user_profile(user_id)

    if not user:

        return jsonify({
            "message": "User not found"
        }), 404

    return jsonify({

        "id": user.id,
        "name": user.name,
        "email": user.email

    }), 200


@auth_bp.route(
    "/change-password",
    methods=["PUT"]
)
@jwt_required()
def change_password():

    user_id = get_current_user()

    data = request.get_json()

    current_password = data.get("currentPassword")
    new_password = data.get("newPassword")
    confirm_password = data.get("confirmPassword")

    if not current_password or not new_password or not confirm_password:

        return jsonify({
            "message": "All password fields are required"
        }), 400

    if new_password != confirm_password:

        return jsonify({
            "message": "New password and confirm password do not match"
        }), 400

    if len(new_password) < 6:

        return jsonify({
            "message": "Password must be at least 6 characters"
        }), 400

    result = change_user_password(
        user_id,
        current_password,
        new_password
    )

    return jsonify({
        "message": result["message"]
    }), result["status"]