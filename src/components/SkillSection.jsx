import React, { useState, useEffect } from "react";

export default function SkillSection() {
  const [skills, setSkills] = useState(() => JSON.parse(localStorage.getItem("skills")) || []);
  const [skill, setSkill] = useState("");

  useEffect(() => {
    localStorage.setItem("skills", JSON.stringify(skills));
  }, [skills]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!skill.trim()) return;
    setSkills([...skills, { id: Date.now(), name: skill }]);
    setSkill("");
  };

  const handleDelete = (id) => setSkills(skills.filter((s) => s.id !== id));

  return (
    <section className="section">
      <h2>Skills</h2>
      <form className="form" onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Enter skill"
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul className="skill-list">
        {skills.map((s) => (
          <li key={s.id}>
            {s.name}
            <button onClick={() => handleDelete(s.id)}>❌</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
