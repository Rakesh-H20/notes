import React, { useState, useEffect } from 'react';
import NoteForm from './NoteForm';

function NoteList({ user }) {
  const [notes, setNotes] = useState([]);
  const [editNote, setEditNote] = useState(null);

  const fetchNotes = async () => {
    const res = await fetch(`http://localhost:5000/notes/${user.id}`);
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/notes/${id}`, { method: 'DELETE' });
    fetchNotes();
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await fetch(`http://localhost:5000/notes/${editNote.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: editNote.title, content: editNote.content }),
    });
    setEditNote(null);
    fetchNotes();
  };

  return (
    <div>
      <h2>Your Notes</h2>
      {notes.map((note) => (
        <div key={note.id} style={{ border: '1px solid gray', padding: '10px', margin: '10px 0' }}>
          {editNote && editNote.id === note.id ? (
            <form onSubmit={handleUpdate}>
              <input
                value={editNote.title}
                onChange={(e) => setEditNote({ ...editNote, title: e.target.value })}
              />
              <textarea
                value={editNote.content}
                onChange={(e) => setEditNote({ ...editNote, content: e.target.value })}
              />
              <button type="submit">Save</button>
              <button onClick={() => setEditNote(null)}>Cancel</button>
            </form>
          ) : (
            <>
              <h4>{note.title}</h4>
              <p>{note.content}</p>
              <button onClick={() => setEditNote(note)}>Edit</button>
              <button onClick={() => handleDelete(note.id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default NoteList;
