import { useState, useEffect } from "react";

const emptyForm = { name: "", email: "", phone: "", course: "", year: "" };

function StudentForm({ onSave, editingStudent, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setForm(editingStudent);
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [editingStudent]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const err = {};
    if (form.name.trim().length < 3) err.name = "Name must be at least 3 letters";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Enter a valid email";
    if (!/^[0-9]{10}$/.test(form.phone)) err.phone = "Phone must be 10 digits";
    if (!form.course) err.course = "Select a course";
    if (!form.year) err.year = "Select a year";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave(form);
    setForm(emptyForm);
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3>{editingStudent ? "Edit Student" : "Register Student"}</h3>

      <div className="form-grid">
        <div>
          <label>Name</label>
          <input name="name" value={form.name} onChange={handleChange} />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div>
          <label>Email</label>
          <input name="email" value={form.email} onChange={handleChange} />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div>
          <label>Phone</label>
          <input name="phone" value={form.phone} onChange={handleChange} />
          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>

        <div>
          <label>Course</label>
          <select name="course" value={form.course} onChange={handleChange}>
            <option value="">-- Select --</option>
            <option>B.E CSE</option>
            <option>B.Tech IT</option>
            <option>BCA</option>
            <option>MCA</option>
            <option>B.Sc CS</option>
          </select>
          {errors.course && <p className="error">{errors.course}</p>}
        </div>

        <div>
          <label>Year</label>
          <select name="year" value={form.year} onChange={handleChange}>
            <option value="">-- Select --</option>
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
            <option>4th Year</option>
          </select>
          {errors.year && <p className="error">{errors.year}</p>}
        </div>
      </div>

      <div className="btn-row">
        <button className="btn" type="submit">
          {editingStudent ? "Update" : "Add Student"}
        </button>
        {editingStudent && (
          <button className="btn gray" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default StudentForm;
