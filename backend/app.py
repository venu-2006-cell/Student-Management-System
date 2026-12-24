
from flask import Flask, request, jsonify
from flask_cors import CORS
from database import get_connection

app = Flask(__name__)
CORS(app)


# HOME
@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Student Management API is running",
        "status": "Success",
        "students_api": "/api/students"
    }), 200


# CREATE STUDENT
@app.route("/api/students", methods=["POST"])
def create_student():
    data = request.get_json(silent=True)

    if not data or not all(
        data.get(field) for field in ["name", "email", "department"]
    ):
        return jsonify({"message": "All fields are required"}), 400

    db = cursor = None

    try:
        db = get_connection()
        cursor = db.cursor()

        cursor.execute("""
            INSERT INTO students (name, email, department)
            VALUES (%s, %s, %s)
        """, (
            data["name"],
            data["email"],
            data["department"]
        ))

        db.commit()

        return jsonify({
            "message": "Student created successfully",
            "id": cursor.lastrowid
        }), 201

    except Exception as e:
        if db:
            db.rollback()

        return jsonify({
            "message": "Unable to create student",
            "error": str(e)
        }), 400

    finally:
        if cursor:
            cursor.close()
        if db:
            db.close()


# READ ALL STUDENTS
@app.route("/api/students", methods=["GET"])
def get_students():
    db = cursor = None

    try:
        db = get_connection()
        cursor = db.cursor(dictionary=True)

        cursor.execute("SELECT * FROM students")
        result = cursor.fetchall()

        return jsonify(result), 200

    except Exception as e:
        return jsonify({
            "message": "Unable to fetch students",
            "error": str(e)
        }), 500

    finally:
        if cursor:
            cursor.close()
        if db:
            db.close()


# READ ONE STUDENT
@app.route("/api/students/<int:id>", methods=["GET"])
def get_student(id):
    db = cursor = None

    try:
        db = get_connection()
        cursor = db.cursor(dictionary=True)

        cursor.execute(
            "SELECT * FROM students WHERE id = %s",
            (id,)
        )

        result = cursor.fetchone()

        if not result:
            return jsonify({
                "message": "Student not found"
            }), 404

        return jsonify(result), 200

    except Exception as e:
        return jsonify({
            "message": "Unable to fetch student",
            "error": str(e)
        }), 500

    finally:
        if cursor:
            cursor.close()
        if db:
            db.close()


# UPDATE STUDENT
@app.route("/api/students/<int:id>", methods=["PUT"])
def update_student(id):
    data = request.get_json(silent=True)

    if not data or not all(
        data.get(field) for field in ["name", "email", "department"]
    ):
        return jsonify({"message": "All fields are required"}), 400

    db = cursor = None

    try:
        db = get_connection()
        cursor = db.cursor()

        cursor.execute("""
            UPDATE students
            SET name = %s, email = %s, department = %s
            WHERE id = %s
        """, (
            data["name"],
            data["email"],
            data["department"],
            id
        ))

        db.commit()

        if cursor.rowcount == 0:
            check_cursor = db.cursor()
            check_cursor.execute(
                "SELECT id FROM students WHERE id = %s",
                (id,)
            )
            exists = check_cursor.fetchone()
            check_cursor.close()

            if not exists:
                return jsonify({
                    "message": "Student not found"
                }), 404

        return jsonify({
            "message": "Student updated successfully"
        }), 200

    except Exception as e:
        if db:
            db.rollback()

        return jsonify({
            "message": "Unable to update student",
            "error": str(e)
        }), 400

    finally:
        if cursor:
            cursor.close()
        if db:
            db.close()


# DELETE STUDENT
@app.route("/api/students/<int:id>", methods=["DELETE"])
def delete_student(id):
    db = cursor = None

    try:
        db = get_connection()
        cursor = db.cursor()

        cursor.execute(
            "DELETE FROM students WHERE id = %s",
            (id,)
        )

        db.commit()

        if cursor.rowcount == 0:
            return jsonify({
                "message": "Student not found"
            }), 404

        return jsonify({
            "message": "Student deleted successfully"
        }), 200

    except Exception as e:
        if db:
            db.rollback()

        return jsonify({
            "message": "Unable to delete student",
            "error": str(e)
        }), 400

    finally:
        if cursor:
            cursor.close()
        if db:
            db.close()


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
