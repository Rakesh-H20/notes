import React, { useState } from 'react';

function Login({ setUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [registerMode, setRegisterMode] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = registerMode ? '/register' : '/login';
    const res = await fetch(`http://localhost:5000${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (res.ok) {
      if (!registerMode) setUser({ id: data.user_id, username });
      else alert('User registered! Please login.');
    } else {
      alert(data.message);
    }
  };

  return (
    <div>
      <h2>{registerMode ? 'Register' : 'Login'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">{registerMode ? 'Register' : 'Login'}</button>
      </form>
      <button onClick={() => setRegisterMode(!registerMode)}>
        {registerMode ? 'Login instead' : 'Register instead'}
      </button>
    </div>
  );
}

export default Login;
