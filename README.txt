# Student CRUD React Frontend

## Run
1. Keep the Flask backend running at http://127.0.0.1:5000.
2. Open a terminal in this folder.
3. Run `npm install`
4. Run `npm run dev`
5. Open the localhost URL shown by Vite.

## Backend CORS
Install Flask CORS in the Python backend environment:
`pip install flask-cors`

At the top of app.py add:
`from flask_cors import CORS`

Immediately after `app = Flask(__name__)` add:
`CORS(app)`

Restart Flask after changing app.py.

This frontend calls:
- GET /api/students
- POST /api/students
- GET /api/students/:id (backend route available)
- PUT /api/students/:id
- DELETE /api/students/:id
