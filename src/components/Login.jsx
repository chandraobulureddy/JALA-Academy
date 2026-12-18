import React, { useState } from 'react';
import { Mail, LockKeyhole } from 'lucide-react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');

  function submit(e) {
    e.preventDefault();
    if (!email.trim() || !password) return setError('Please enter your email and password.');
    // Demo-only front-end login. Replace with an API call for production.
    if (email === 'training@jalaacademy.com' && password === 'jobprogram') {
      setError('');
      onLogin(remember);
    } else {
      setError('Invalid demo credentials. Please check the details above.');
    }
  }

  return <main className="login-page">
    <section className="login-intro">
      <h1>JALA Academy</h1>
      <p>Use the below details to login</p>
      <p className="credential">Email : training@jalaacademy.com</p>
      <p className="credential">Password : jobprogram</p>
      <strong className="highlight">Learn everything on Real-Time Scenarios. FREE for all.</strong>
    </section>
    <section className="login-card">
      <h2>Sign in</h2>
      <form onSubmit={submit}>
        <label className="field">
          <input type="text" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email or Mobile No" aria-label="Email or Mobile No" />
          <Mail size={22} />
        </label>
        <label className="field">
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" aria-label="Password" />
          <LockKeyhole size={22} />
        </label>
        <div className="login-actions">
          <label className="remember"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} /> Remember Me</label>
          <button className="btn primary" type="submit">Sign In</button>
        </div>
        {error && <p className="error-message" role="alert">{error}</p>}
      </form>
      <div className="or-divider">- OR -</div>
      <button className="btn forgot" type="button" onClick={() => setError('For this demo, use the credentials displayed above.')}>Forgot Password</button>
      <button className="admin-link" type="button" onClick={() => setError('Admin login is not configured in this demo.')}>Admin Login</button>
    </section>
    <aside className="login-promo">
      JALA Academy offers Job Guaranteed Programs for Freshers to 12 years’ experience on Full Stack Development / Automation Testing / Dev-Ops / QA / SDET / Cyber Security / RPA / Cloud Technologies. Training would be completely on live Project scenarios. Read our website JALA Academy for more details : https://jalaacademy.com/
    </aside>
  </main>;
}