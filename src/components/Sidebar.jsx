import React from 'react';
import { ChevronDown, ChevronLeft, LogOut, UserRound } from 'lucide-react';
import { mainItems, moreItems } from '../data/menu';

export default function Sidebar({ page, setPage, open, setOpen, moreOpen, setMoreOpen, onLogout }) {
  return <>
    {open && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={() => setOpen(false)} />}
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="profile">
        <div className="avatar"><UserRound size={34} /></div>
        <div><strong>Guest User</strong><span>♟ &nbsp;User</span></div>
      </div>
      <nav>
        {mainItems.map(item => <button key={item.label} className={`nav-item ${page === item.label ? 'active' : ''}`} onClick={() => { setPage(item.label); setOpen(false); }}>
          <item.icon size={22} /><span>{item.label}</span>{item.label === 'Employee' && <ChevronLeft className="nav-tail" size={18} />}
        </button>)}
        <button className={`nav-item ${moreOpen ? 'expanded' : ''}`} onClick={() => setMoreOpen(!moreOpen)}>
          <span className="grid-icon">▦</span><span>More</span><ChevronDown className="nav-tail" size={18} />
        </button>
        {moreOpen && <div className="subnav">
          {moreItems.map(item => <button key={item.label} className={`subnav-item ${page === item.label ? 'selected' : ''}`} onClick={() => { setPage(item.label); setOpen(false); }}>
            <item.icon size={19} /><span>{item.label}</span>
          </button>)}
        </div>}
        <button className="nav-item settings-item" onClick={() => { setPage('Settings'); setOpen(false); }}>
          <span className="settings-symbol">⚙</span><span>Settings</span><ChevronLeft className="nav-tail" size={18} />
        </button>
      </nav>
      <button className="sidebar-logout" onClick={onLogout}><LogOut size={18} /> Sign out</button>
    </aside>
  </>;
}