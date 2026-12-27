'use client';
import { useState } from 'react';
import Dashboard from './dashboard';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function Home() {
  const [token,setToken] = useState<string | null>(null);
  const [email,setEmail] = useState('student@campus.local');
  const [password,setPassword] = useState('Student@123');
  const [error,setError] = useState('');

  async function login(e: React.FormEvent) {
    e.preventDefault(); setError('');
    try {
      const r = await fetch(`${API}/auth/login`, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});
      const data = await r.json();
      if (!r.ok) throw new Error(data.message);
      setToken(data.token);
    } catch(err:any) { setError(err.message); }
  }

  if (token) return <Dashboard token={token} />;
  return <main className="container"><div className="card login">
    <h1>Smart Campus</h1><p className="muted">Student Services Platform</p>
    <form onSubmit={login}>
      <label>Email</label><input className="input" value={email} onChange={e=>setEmail(e.target.value)}/>
      <label>Password</label><input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)}/>
      {error && <p className="error">{error}</p>}
      <button className="btn">Sign in</button>
    </form>
    <p className="muted">Demo: student@campus.local / Student@123</p>
  </div></main>;
}
