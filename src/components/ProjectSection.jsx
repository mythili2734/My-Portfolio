import React, { useState, useEffect } from "react";

export default function ProjectSection() {
  const [projects, setProjects] = useState(() => JSON.parse(localStorage.getItem("projects")) || []);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const newProject = { id: Date.now(), title, desc };
    setProjects([...projects, newProject]);
    setTitle("");
    setDesc("");
  };

  const handleDelete = (id) => setProjects(projects.filter((p) => p.id !== id));

  const handleEdit = (p) => {
    setEditId(p.id);
    setTitle(p.title);
    setDesc(p.desc);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setProjects(
      projects.map((p) =>
        p.id === editId ? { ...p, title, desc } : p
      )
    );
    setEditId(null);
    setTitle("");
    setDesc("");
  };

  return (
    <section className="section">
      <h2>Projects</h2>
      <form className="form" onSubmit={editId ? handleSave : handleAdd}>
        <input
          type="text"
          placeholder="Project title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <button type="submit">{editId ? "Save" : "Add"}</button>
      </form>

      <div className="card-list">
        {projects.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <div className="actions">
              <button onClick={() => handleEdit(p)}>✏️ Edit</button>
              <button onClick={() => handleDelete(p.id)}>🗑️ Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
