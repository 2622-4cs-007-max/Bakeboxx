import { useState, useEffect } from "react";

function NoteBox() {
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("Not saved");

  useEffect(() => {
    if (note === "") {
      setStatus("Not saved");
      return;
    }

    setStatus("Saving...");

    const timer = setTimeout(() => {
      setStatus("Saved!");
    }, 1000);

    return () => clearTimeout(timer);
  }, [note]);

  return (
    <div className="note-box">
      <h2>My Notes</h2>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write your note here..."
      />

      <p>{status}</p>
    </div>
  );
}

export default NoteBox;