import { useState, useEffect } from "react";
import StudentForm from "./StudentForm";

function Students() {
  const [students, setStudents] = useState(() =>
    JSON.parse(localStorage.getItem("students") || "[]")
  );
  const [search, setSearch] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const saveStudent = (data) => {
    if (editingStudent) {
      setStudents(
        students.map((s) => (s.id === editingStudent.id ? { ...data, id: s.id } : s))
      );
      setEditingStudent(null);
    } else {
      setStudents([...students, { ...data, id: Date.now() }]);
    }
  };

  const deleteStudent = (id) => {
    if (window.confirm("Delete this student?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  const filtered = students.filter((s) => {
    const text = search.toLowerCase();
    return (
      s.name.toLowerCase().includes(text) ||
      s.email.toLowerCase().includes(text) ||
      s.course.toLowerCase().includes(text)
    );
  });

  return (
    <div>
      <StudentForm
        onSave={saveStudent}
        editingStudent={editingStudent}
        onCancel={() => setEditingStudent(null)}
      />

      <div className="card">
        <div className="list-header">
          <h3>Student List ({filtered.length})</h3>
          <input
            className="search"
            placeholder="Search by name, email or course"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {filtered.length === 0 ? (
          <p className="empty">No students found</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Course</th>
                  <th>Year</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s.id}>
                    <td>{s.name}</td>
                    <td>{s.email}</td>
                    <td>{s.phone}</td>
                    <td>{s.course}</td>
                    <td>{s.year}</td>
                    <td>
                      <button
                        className="btn small"
                        onClick={() => {
                          setEditingStudent(s);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                      >
                        Edit
                      </button>{" "}
                      <button
                        className="btn small danger"
                        onClick={() => deleteStudent(s.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Students;
