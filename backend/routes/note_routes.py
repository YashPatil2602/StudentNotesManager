from flask import Blueprint, request, jsonify

from flask_jwt_extended import jwt_required

from utils.jwt_utils import get_current_user

from services.note_service import (
    create_note,
    get_all_notes,
    get_note,
    update_note,
    delete_note
)


note_bp = Blueprint(
    "notes",
    __name__,
    url_prefix="/api/notes"
)


# GET ALL NOTES
@note_bp.route("", methods=["GET"])
@jwt_required()
def notes():

    user_id = get_current_user()

    notes = get_all_notes(user_id)

    return jsonify([
        {
            "id": note.id,
            "title": note.title,
            "description": note.content,
            "category": note.category,
            "created_at": (
                note.created_at.isoformat()
                if note.created_at
                else None
            )
        }
        for note in notes
    ])


# CREATE NOTE
@note_bp.route("", methods=["POST"])
@jwt_required()
def add_note():

    user_id = get_current_user()

    data = request.get_json()

    note = create_note(
        data["title"],
        data["description"],
        data.get("category"),
        user_id
    )

    return jsonify({
        "message": "Note created successfully",
        "id": note.id
    }), 201


# DASHBOARD
@note_bp.route("/dashboard", methods=["GET"])
@jwt_required()
def dashboard():

    user_id = get_current_user()

    notes = get_all_notes(user_id)

    total_notes = len(notes)

    categories = list(
        set(
            note.category
            for note in notes
            if note.category
        )
    )

    recent_notes = [
        {
            "id": note.id,
            "title": note.title,
            "category": note.category,
            "created_at": (
                note.created_at.isoformat()
                if note.created_at
                else None
            )
        }
        for note in notes[:5]
    ]

    return jsonify({
        "total_notes": total_notes,
        "categories": len(categories),
        "recent_notes": recent_notes
    })


# SEARCH NOTES
@note_bp.route("/search", methods=["GET"])
@jwt_required()
def search_notes():

    user_id = get_current_user()

    keyword = request.args.get("q", "").lower()

    notes = get_all_notes(user_id)

    filtered_notes = [
        note for note in notes
        if keyword in note.title.lower()
        or keyword in note.content.lower()
        or (
            note.category
            and keyword in note.category.lower()
        )
    ]

    return jsonify([
        {
            "id": note.id,
            "title": note.title,
            "description": note.content,
            "category": note.category,
            "created_at": (
                note.created_at.isoformat()
                if note.created_at
                else None
            )
        }
        for note in filtered_notes
    ])


# FILTER NOTES BY CATEGORY
@note_bp.route("/category", methods=["GET"])
@jwt_required()
def filter_notes_by_category():

    user_id = get_current_user()

    selected_category = request.args.get(
        "category",
        ""
    ).strip()

    notes = get_all_notes(user_id)

    if selected_category and selected_category != "All":

        notes = [
            note for note in notes
            if note.category
            and note.category.strip().lower()
            == selected_category.lower()
        ]

    return jsonify([
        {
            "id": note.id,
            "title": note.title,
            "description": note.content,
            "category": note.category,
            "created_at": (
                note.created_at.isoformat()
                if note.created_at
                else None
            )
        }
        for note in notes
    ]), 200

# GET ALL CATEGORIES
@note_bp.route("/categories", methods=["GET"])
@jwt_required()
def get_categories():

    user_id = get_current_user()

    notes = get_all_notes(user_id)

    categories = []

    for note in notes:

        if note.category and note.category.strip():

            categories.append(
                note.category.strip()
            )

    unique_categories = sorted(
        list(set(categories))
    )

    return jsonify(unique_categories), 200


# GET SINGLE NOTE
@note_bp.route("/<int:id>", methods=["GET"])
@jwt_required()
def single_note(id):

    user_id = get_current_user()

    note = get_note(id, user_id)

    if not note:

        return jsonify({
            "message": "Note not found"
        }), 404

    return jsonify({
        "id": note.id,
        "title": note.title,
        "description": note.content,
        "category": note.category
    })


# UPDATE NOTE
@note_bp.route("/<int:id>", methods=["PUT"])
@jwt_required()
def edit_note(id):

    user_id = get_current_user()

    note = get_note(id, user_id)

    if not note:

        return jsonify({
            "message": "Note not found"
        }), 404

    data = request.get_json()

    update_note(
        note,
        data["title"],
        data.get("category"),
        data["description"]
    )

    return jsonify({
        "message": "Note updated successfully"
    })


# DELETE NOTE
@note_bp.route("/<int:id>", methods=["DELETE"])
@jwt_required()
def remove_note(id):

    user_id = get_current_user()

    note = get_note(id, user_id)

    if not note:

        return jsonify({
            "message": "Note not found"
        }), 404

    delete_note(note)

    return jsonify({
        "message": "Note deleted successfully"
    })