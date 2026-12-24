import React, { useCallback, useEffect, useState } from "react";
const API_URL = "http://127.0.0.1:5000/api/students";
const emptyForm = { name: "", email: "", department: "" };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadStudents = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not load students");
      setStudents(data);
    } catch (err) {
      setError(`${err.message}. Check that Flask is running on port 5000.`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    const url = editingId ? `${API_URL}/${editingId}` : API_URL;
    const method = editingId ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Request failed");

      setMessage(data.message || (editingId ? "Student updated" : "Student added"));
      setForm(emptyForm);
      setEditingId(null);
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  function startEdit(student) {
    setEditingId(student.id);
    setForm({
      name: student.name || "",
      email: student.email || "",
      department: student.department || "",
    });
    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function deleteStudent(id) {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    setMessage("");
    setError("");
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Delete failed");
      setMessage(data.message || "Student deleted");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page">
      <header className="topbar">
        <div className="brand-mark">S</div>
        <div>
          <p className="eyebrow">STUDENT PORTAL</p>
          <h1>Student Management</h1>
        </div>
        <div className="api-status"><span /> Flask API</div>
      </header>

      <section className="intro">
        <div>
          <p className="eyebrow">CRUD APPLICATION</p>
          <h2>Manage your students</h2>
          <p className="subtext">Add, view, update and delete student records in your MySQL database.</p>
        </div>
        <div className="total-card">
          <span>Total students</span>
          <strong>{students.length}</strong>
        </div>
      </section>

      <section className="form-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{editingId ? "EDIT RECORD" : "NEW RECORD"}</p>
            <h3>{editingId ? `Update student #${editingId}` : "Add a student"}</h3>
          </div>
          {editingId && <button className="text-button" type="button" onClick={cancelEdit}>Cancel edit</button>}
        </div>

        <form onSubmit={handleSubmit}>
          <label>
            Full name
            <input name="name" value={form.name} onChange={handleChange} placeholder="Enter student name" required />
          </label>
          <label>
            Email address
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="student@example.com" required />
          </label>
          <label>
            Department
            <select name="department" value={form.department} onChange={handleChange} required>
              <option value="">Select department</option>
              <option value="AIDS">AIDS</option>
              <option value="AIML">AIML</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="EEE">EEE</option>
              <option value="AGRI">AGRI</option>
              <option value="BME">BME</option>
              <option value="MECH">MECH</option>
              <option value="Other">Other</option>
            </select>
          </label>
          <button className="primary-button" type="submit">{editingId ? "Save changes" : "Add student"}</button>
        </form>
        {message && <p className="notice success">{message}</p>}
        {error && <p className="notice error">{error}</p>}
      </section>

      <section className="table-card">
        <div className="section-heading table-heading">
          <div>
            <p className="eyebrow">DATABASE RECORDS</p>
            <h3>Student directory</h3>
          </div>
          <button className="secondary-button" onClick={loadStudents} type="button">↻ Refresh</button>
        </div>

        {loading ? <div className="empty-state">Loading student records...</div> :
          students.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">▤</div>
              <strong>No students yet</strong>
              <span>Add your first student using the form above.</span>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>ID</th><th>STUDENT</th><th>EMAIL</th><th>DEPARTMENT</th><th>ACTIONS</th></tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id}>
                      <td className="id-cell">#{student.id}</td>
                      <td className="name-cell">{student.name}</td>
                      <td>{student.email}</td>
                      <td><span className="dept-pill">{student.department}</span></td>
                      <td>
                        <div className="actions">
                          <button className="edit-button" onClick={() => startEdit(student)} type="button">Edit</button>
                          <button className="delete-button" onClick={() => deleteStudent(student.id)} type="button">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
      </section>
      <footer>Student Management System <span>•</span> React + Flask + MySQL</footer>
    </main>
  );
}