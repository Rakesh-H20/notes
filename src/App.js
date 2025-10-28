

import React, { useState } from 'react';
import NoteList from './components/NoteList';
import NoteForm from './components/NoteForm';
import Login from './components/Login';

function App() {
  const [user, setUser] = useState(null);

  if (!user) return <Login setUser={setUser} />;

  return (
    <div className="App">
      <h1>TakeNotes</h1>
      <NoteForm user={user} refreshNotes={() => {}} />
      <NoteList user={user} />
    </div>
  );
}

export default App;
