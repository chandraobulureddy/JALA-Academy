import React, { useState } from 'react';
import { Menu, LogOut } from 'lucide-react';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import DemoPage from './pages/DemoPage';
import './styles.css';

export default function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [page, setPage] = useState('Home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(true);

  if (!authenticated) return <Login onLogin={() => setAuthenticated(true)} />;

  return <div className="app-shell">
    <header className="brand-header">Magnus</header>
    <div className="topbar">
      <button aria-label="Open menu" onClick={() => setSidebarOpen(!sidebarOpen)}><Menu size={25} /></button>
      <button aria-label="Sign out" onClick={() => setAuthenticated(false)}><LogOut size={22} /></button>
    </div>
    <Sidebar page={page} setPage={setPage} open={sidebarOpen} setOpen={setSidebarOpen} moreOpen={moreOpen} setMoreOpen={setMoreOpen} onLogout={() => setAuthenticated(false)} />
    <main className="main-area">
      {page === 'Home' ? <Home /> : page === 'Employee' ? <section className="demo-page"><div className="page-heading"><span>Dashboard</span><h1>Employee</h1><p>Employee section</p></div><div className="demo-card">Employee management content can be added here.</div></section> : page === 'Settings' ? <section className="demo-page"><div className="page-heading"><h1>Settings</h1><p>Application settings</p></div><div className="demo-card">Settings and profile preferences.</div></section> : <DemoPage title={page} />}
    </main>
    <footer className="footer">Copyright © 2026 <a href="https://jalatechnologies.com" target="_blank" rel="noreferrer">JALA Technologies</a>. All rights reserved.</footer>
  </div>;
}
