import os
from dotenv import load_dotenv

load_dotenv()


class Config:

    SECRET_KEY = os.getenv(
        "SECRET_KEY"
    )

    JWT_SECRET_KEY="student_notes_manager_super_secret_key_2026"


    SQLALCHEMY_DATABASE_URI = (
        "mysql+pymysql://"
        + os.getenv("DB_USER")
        + ":"
        + os.getenv("DB_PASSWORD")
        + "@"
        + os.getenv("DB_HOST")
        + ":"
        + os.getenv("DB_PORT")
        + "/"
        + os.getenv("DB_NAME")
    )


    SQLALCHEMY_TRACK_MODIFICATIONS = False