import { useState } from "react";
import Header from "./component/Header";
import Note from "./component/Note";
import CreateNote from "./component/CreateNote";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  function addNote(newNote) {
    setNotes((prev) => [...prev, newNote]);
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((_, index) => index !== id));
  }

  function toggleTheme() {
    setDarkMode((prev) => !prev);
  }

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Header darkMode={darkMode} toggleTheme={toggleTheme} />
      <CreateNote onAdd={addNote} />
      <div className="notes-container">
        {notes.map((note, index) => (
          <Note
            key={index}
            id={index}
            title={note.title}
            content={note.content}
            onDelete={deleteNote}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
