# Student Management System

A full-stack Student Management System built using **React.js, Python Flask, and MySQL**. This application allows users to manage student records through a simple and responsive web interface.

## 🚀 Project Overview

The Student Management System is a CRUD (Create, Read, Update, Delete) web application designed to simplify student record management.

Users can add new students, view student details, update existing records, and delete student information. The application uses Flask REST APIs to communicate between the React frontend and MySQL database.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Python
- Flask
- Flask-CORS
- REST API

### Database
- MySQL

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Postman (optional)

## ✨ Features

- **Add Student:** Register new student details.
- **View Students:** Display all registered students.
- **Update Student:** Edit existing student information.
- **Delete Student:** Remove student records.
- **Database Integration:** Store student information in MySQL.
- **REST API:** Connect React frontend with Flask backend.
- **Responsive UI:** User-friendly dashboard interface.
- **Refresh Records:** Reload student information from the database.

## 📂 Project Structure

```text
Student_Management_System/
│
├── backend/
│   ├── app.py
│   ├── database.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   │
│   ├── index.html
│   └── package.json
│
├── .gitignore
└── README.md
```

## 🗄️ Database Setup

Create a MySQL database:

```sql
CREATE DATABASE crud_db;

USE crud_db;
```

Create the students table:

```sql
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    department VARCHAR(100)
);
```

Update your MySQL username and password in `database.py`.

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/Student-Management-System.git
```

```bash
cd Student-Management-System
```

### 2. Backend Setup

Open the backend folder:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install flask flask-cors mysql-connector-python
```

Run the Flask application:

```bash
python app.py
```

Backend URL:

```text
http://127.0.0.1:5000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/<id>` | Get student by ID |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/<id>` | Update student |
| DELETE | `/api/students/<id>` | Delete student |

## 🔄 Application Workflow

1. User interacts with the React.js frontend.
2. React sends HTTP requests to Flask REST APIs.
3. Flask processes the requested operation.
4. Flask connects to the MySQL database.
5. MySQL stores or retrieves student information.
6. Flask returns JSON responses to React.
7. React updates the user interface.

## 🎯 Project Objective

The main objective of this project is to develop a full-stack web application that demonstrates frontend development, backend API development, database connectivity, and CRUD operations using modern web technologies.

## 👨‍💻 Developer

**Developed by:** Your Name

**Project:** Student Management System

**Technology Stack:** React.js | Python Flask | MySQL

---

⭐ If you find this project useful, consider giving it a star on GitHub.
