import { ChevronRight, Menu, X } from 'lucide-react';
import { isFirebaseConfigured } from '../firebase.js';
import { useState } from 'react';
import { Link } from 'react-router';
import { Brand, CourseNav } from './Sidebar.jsx';

export default function Header({ page }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="topbar">
      <div className="mobile-brand"><Brand /></div>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Workspace</Link><ChevronRight size={15} />
        <span aria-current="page">{page}</span>
      </nav>
      <div className="topbar-right">
        <span className={`db-tag ${isFirebaseConfigured() ? 'db-on' : 'db-off'}`} title={isFirebaseConfigured() ? 'Quiz submissions sync to Firestore' : 'Set VITE_FIREBASE_* in .env to enable quiz DB sync'}>
          {isFirebaseConfigured() ? 'Quiz DB on' : 'Quiz DB off'}
        </span>
        <span className="top-tag"><span /> Part 03</span>
        <button className="icon-button mobile-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-controls="mobile-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <div className="mobile-menu" id="mobile-navigation" hidden={!menuOpen}>
        <CourseNav label="Mobile course navigation" onNavigate={() => setMenuOpen(false)} />
      </div>
    </header>
  );
}