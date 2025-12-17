import { useEffect, useState } from "react";

const API_URL = "http://localhost:4000/api";

export default function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [marks, setMarks] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/students`)
      .then(res => res.json())
      .then(data => setStudents(data))
      .catch(err => console.error(err));
  }, []);

  const addStudent = async () => {
    if (!name || !rollNo) {
      alert("Name and Roll No required");
      return;
    }

    const res = await fetch(`${API_URL}/students`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, rollNo, marks: Number(marks) })
    });

    const newStudent = await res.json();
    setStudents([...students, newStudent]);

    setName("");
    setRollNo("");
    setMarks("");
  };

  const deleteStudent = async (id) => {
    await fetch(`${API_URL}/students/${id}`, { method: "DELETE" });
    setStudents(students.filter(s => s.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Student Management System</h1>

      <h3>Add Student</h3>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Roll No" value={rollNo} onChange={e => setRollNo(e.target.value)} />
      <input placeholder="Marks" value={marks} onChange={e => setMarks(e.target.value)} />
      <button onClick={addStudent}>Add</button>

      <h3>Students List</h3>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Roll No</th>
            <th>Marks</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.rollNo}</td>
              <td>{s.marks}</td>
              <td>
                <button onClick={() => deleteStudent(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

