from database.db import db
from models.note_model import Note


def create_note(title, content, category, user_id):

    note = Note(
        title=title,
        content=content,
        category=category,
        user_id=user_id
    )

    db.session.add(note)
    db.session.commit()

    return note


def get_all_notes(user_id):

    return Note.query.filter_by(
        user_id=user_id
    ).order_by(
        Note.created_at.desc()
    ).all()


def get_note(note_id, user_id):

    return Note.query.filter_by(
        id=note_id,
        user_id=user_id
    ).first()


def update_note(note, title, category, content):

    note.title = title
    note.category = category
    note.content = content

    db.session.commit()

    return note


def delete_note(note):

    db.session.delete(note)
    db.session.commit()