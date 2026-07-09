from flask import Flask, jsonify
from flask_cors import CORS

from config import Config
from database.db import db
from models.user_model import User
from flask_jwt_extended import JWTManager
from routes.auth_routes import auth_bp
from models.note_model import Note
from routes.note_routes import note_bp

def create_app():

    app = Flask(__name__)
    
    app.config.from_object(Config)

    jwt = JWTManager(app)

    CORS(
        app,
        origins=[
            "http://localhost:5173"
        ],
        supports_credentials=True
    )


    db.init_app(app)


    with app.app_context():
        db.create_all()
        
    app.register_blueprint(auth_bp)
    app.register_blueprint(note_bp)

    @app.route("/")
    def home():

        return jsonify({
            "message": "Student Notes Manager API Running"
        })


    return app



app = create_app()


if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=5001,
        debug=True
    )