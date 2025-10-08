import React, { useState, useEffect } from "react";

export default function EducationSection() {
  const [education, setEducation] = useState(() => JSON.parse(localStorage.getItem("education")) || []);
  const [school, setSchool] = useState("");
  const [degree, setDegree] = useState("");

  useEffect(() => {
    localStorage.setItem("education", JSON.stringify(education));
  }, [education]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!school.trim()) return;
    setEducation([...education, { id: Date.now(), school, degree }]);
    setSchool("");
    setDegree("");
  };

  const handleDelete = (id) => setEducation(education.filter((e) => e.id !== id));

  return (
    <section className="section">
      <h2>Education</h2>
      <form className="form" onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Institution name"
          value={school}
          onChange={(e) => setSchool(e.target.value)}
        />
        <input
          type="text"
          placeholder="Degree / Year"
          value={degree}
          onChange={(e) => setDegree(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul className="education-list">
        {education.map((e) => (
          <li key={e.id}>
            <strong>{e.school}</strong> — {e.degree}
            <button onClick={() => handleDelete(e.id)}>❌</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
