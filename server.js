
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Database connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",   // put your MySQL password here
  database: "tvet"
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("Connected to tvet Database");
});


// =============================
// STUDENTS ROUTES
// =============================

// POST /students → Register a student
app.post("/students", (req, res) => {
  const { name, email, department } = req.body;

  const sql = "INSERT INTO students (name, email, department) VALUES (?, ?, ?)";
  
  db.query(sql, [name, email, department], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Student registered successfully", id: result.insertId });
  });
});


// GET /students → List students
app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});


// =============================
// COURSES ROUTES
// =============================

// POST /courses → Add a course
app.post("/courses", (req, res) => {
  const { course_name, course_code, credit_hours } = req.body;

//   const sql = "INSERT INTO courses (course_name, course_code, credit_hours) VALUES (?, ?, ?)";

  db.query(sql, [course_name, course_code, credit_hours], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Course added successfully", id: result.insertId });
  });
});


// GET /courses → List courses
app.get("/courses", (req, res) => {
  db.query("SELECT * FROM courses", (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});


// =============================
// ENROLLMENTS ROUTES
// =============================

// POST /enrollments → Enroll student in a course
app.post("/enrollments", (req, res) => {
  const { student_id, course_id } = req.body;

  const sql = "INSERT INTO enrollments (student_id, course_id) VALUES (?, ?)";

  db.query(sql, [student_id, course_id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Student enrolled successfully", id: result.insertId });
  });
});


// GET /enrollments → View enrollments
app.get("/enrollments", (req, res) => {
  const sql = `
    SELECT enrollments.id,
           students.first_name,
           students.last_name,
           courses.course_name,
           courses.course_code,
           enrollments.enrolled_at
    FROM enrollments
    JOIN students ON enrollments.student_id = students.id
    JOIN courses ON enrollments.course_id = courses.id
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});


// =============================
// SERVER
// =============================

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
