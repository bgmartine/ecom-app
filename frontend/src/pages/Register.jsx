import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const { register } = useAuth();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      nav('/');
    } catch (e) { setErr(e.response?.data?.message || 'Register failed'); }
  };

  return (
    <form onSubmit={submit} className="max-w-sm mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-xl font-semibold mb-4">Create account</h1>
      {err && <div className="text-red-600 text-sm mb-2">{err}</div>}
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="border px-3 py-2 rounded w-full mb-3" />
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="border px-3 py-2 rounded w-full mb-3" />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="border px-3 py-2 rounded w-full mb-3" />
      <button className="w-full bg-black text-white rounded py-2">Sign up</button>
    </form>
  );
}
