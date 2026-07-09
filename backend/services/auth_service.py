from database.db import db
from models.user_model import User

from utils.password_utils import (
    hash_password,
    check_password
)

from utils.jwt_utils import generate_token



def register_user(name,email,password):

    existing_user = User.query.filter_by(
        email=email
    ).first()


    if existing_user:
        return None


    user = User(
        name=name,
        email=email,
        password=hash_password(password)
    )


    db.session.add(user)

    db.session.commit()


    return user




def login_user(email,password):

    user = User.query.filter_by(
        email=email
    ).first()


    if not user:
        return None


    if not check_password(
        password,
        user.password
    ):
        return None


    token = generate_token(
        user.id
    )


    return {
        "token": token,
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email
        }
    }
 
def get_user_profile(user_id):

    user = User.query.get(user_id)

    return user

def change_user_password(
    user_id,
    current_password,
    new_password
):

    user = User.query.get(user_id)

    if not user:

        return {
            "success": False,
            "message": "User not found",
            "status": 404
        }

    if not check_password(
        current_password,
        user.password
    ):

        return {
            "success": False,
            "message": "Current password is incorrect",
            "status": 400
        }

    user.password = hash_password(new_password)

    db.session.commit()

    return {
        "success": True,
        "message": "Password changed successfully",
        "status": 200
    }