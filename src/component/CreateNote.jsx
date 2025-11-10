import { useState } from "react";

function CreateNote({ onAdd }) {
  const [note, setNote] = useState({ title: "", content: "" });

  function handleChange(e) {
    const { name, value } = e.target;
    setNote((prev) => ({ ...prev, [name]: value }));
  }

  function submitNote(e) {
    e.preventDefault();
    if (note.title.trim() || note.content.trim()) {
      onAdd(note);
      setNote({ title: "", content: "" });
    }
  }

  return (
    <div className="create-note">
      <input
        name="title"
        onChange={handleChange}
        value={note.title}
        placeholder="Title"
      />
      <textarea
        name="content"
        onChange={handleChange}
        value={note.content}
        placeholder="Write your note..."
        rows="3"
      />
      <button onClick={submitNote}>➕ Add</button>
    </div>
  );
}

export default CreateNote;
