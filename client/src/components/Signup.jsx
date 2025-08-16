import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Auth.css';
import { Link } from 'react-router-dom';

const Signup = ({ onSignup }) => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [msg, setMsg] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email address';
    if (form.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    return newErrors;
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const res = await fetch('http://localhost:5000/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    const data = await res.json();
    setMsg(data.message);

    if (res.ok) {
      onSignup(data.user);
      navigate('/');
    }
  };

  const checkPasswordCondition = (condition) => {
    switch (condition) {
      case 'length':
        return form.password.length >= 6;
      case 'number':
        return /\d/.test(form.password);
      case 'uppercase':
        return /[A-Z]/.test(form.password);
      default:
        return false;
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleSignup} className="auth-form">
        <h2>Signup</h2>

        <input
          type="text"
          required
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <input
          type="email"
          required
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <input
          type="password"
          required
          placeholder="Password"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <div className="validation-checks">
          <label>
            <input type="checkbox" checked={checkPasswordCondition('length')} readOnly />
            At least 6 characters
          </label>
          <label>
            <input type="checkbox" checked={checkPasswordCondition('number')} readOnly />
            Contains a number
          </label>
          <label>
            <input type="checkbox" checked={checkPasswordCondition('uppercase')} readOnly />
            Contains an uppercase letter
          </label>
        </div>

        <button type="submit">Signup</button>
        {msg && <p className="message">{msg}</p>}
      </form>
    </div>
  );
};

export default Signup;
