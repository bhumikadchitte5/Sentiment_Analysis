// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import '../styles/Auth.css';
// import { Link } from 'react-router-dom';

// const Login = ({ onLogin }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [msg, setMsg] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     const res = await fetch('http://localhost:5000/api/auth/login', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ email, password })
//     });

//     const data = await res.json();
//     setMsg(data.message);

//     if (res.ok) {
//       onLogin(data.user);
//       navigate('/');
//     }
//   };

//   return (
//     <div className="auth-container">
//       <form onSubmit={handleLogin} className="auth-form">
//         <h2>Login</h2>
//         <input type="email" required placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
//         <input type="password" required placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
//         <button type="submit">Login</button>
//         <p>Don't have Account <Link to='/signup'>Signup</Link> </p>
       
//       </form>
//     </div>
//   );
// };

// export default Login;


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Auth.css';
import { Link } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!email) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Invalid email format';
    if (!password) newErrors.password = 'Password is required';
    return newErrors;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    setMsg(data.message);

    if (res.ok) {
      onLogin(data.user);
      navigate('/');
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleLogin} className="auth-form">
        <h2>Login</h2>

        <input
          type="email"
          required
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <input
          type="password"
          required
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <button type="submit">Login</button>
        {msg && <p className="message">{msg}</p>}

        <p>Don't have an account? <Link to='/signup'>Signup</Link></p>
      </form>
    </div>
  );
};

export default Login;
