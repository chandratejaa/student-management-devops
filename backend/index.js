/**
 * backend/index.js
 * Simple Express REST API for students (in-memory)
 *
 * - Health check at GET /api/health
 * - CRUD endpoints under /api/students
 *
 * This file is intentionally simple to teach core concepts.
 */

const express = require('express');         // framework
const cors = require('cors');               // allow cross-origin requests
require('dotenv').config();                 // load .env into process.env

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());           // allow requests from other origins (frontend)
app.use(express.json());   // parse JSON body into req.body

// In-memory store (fast for development)
let students = [
  { id: 1, name: 'Alice', rollNo: '22CSE001', marks: 85 },
  { id: 2, name: 'Bob',   rollNo: '22CSE002', marks: 90 }
];

// ----- Routes ----- //

// Health check — used by load balancers/CI to verify service is up
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' });
});

// Get all students
app.get('/api/students', (req, res) => {
  res.json(students);
});

// Get a single student by id
app.get('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const student = students.find(s => s.id === id);
  if (!student) return res.status(404).json({ error: 'Student not found' });
  res.json(student);
});

// Create a new student
app.post('/api/students', (req, res) => {
  const { name, rollNo, marks } = req.body;
  if (!name || !rollNo) return res.status(400).json({ error: 'name and rollNo are required' });

  const newStudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    name,
    rollNo,
    marks: marks ?? 0
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// Update a student
app.put('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const { name, rollNo, marks } = req.body;

  const idx = students.findIndex(s => s.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Student not found' });

  students[idx] = {
    ...students[idx],
    name: name ?? students[idx].name,
    rollNo: rollNo ?? students[idx].rollNo,
    marks: marks ?? students[idx].marks
  };

  res.json(students[idx]);
});

// Delete a student
app.delete('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const before = students.length;
  students = students.filter(s => s.id !== id);

  if (students.length === before) return res.status(404).json({ error: 'Student not found' });

  res.status(204).send();
});

// Fallback for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
