import React, { useState } from 'react';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    fetch('/api/signup/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((data) => alert(data.message))
      .catch(() => alert('Server connect aagala'));
  };

  return (
    <div className="container py-4" style={{ maxWidth: 400 }}>
      <h2 className="text-center">Sign Up</h2>
      <form onSubmit={submit}>
        <input className="form-control mb-3" name="name" placeholder="Name"
          value={form.name} onChange={change} required />
        <input className="form-control mb-3" name="email" type="email" placeholder="Email"
          value={form.email} onChange={change} required />
        <input className="form-control mb-3" name="password" type="password" placeholder="Password"
          value={form.password} onChange={change} required minLength={6} />
        <button type="submit" className="btn btn-dark w-100">Sign Up</button>
      </form>
    </div>
  );
}