import { BarChart3, Blocks, BookOpen, ClipboardList, Code2, LayoutDashboard, Trophy } from 'lucide-react';
import { Link, NavLink } from 'react-router';

const links = [
  { path: '/', label: 'Dashboard', Icon: LayoutDashboard },
  { path: '/topics', label: 'Training Topics', Icon: BookOpen },
  { path: '/demo', label: 'Demo', Icon: Blocks, end: false },
  { path: '/quiz', label: 'Quiz', Icon: ClipboardList },
  { path: '/results', label: 'Results', Icon: BarChart3 },
  { path: '/leaderboard', label: 'Leaderboard', Icon: Trophy },
];

export function Brand() {
  return (
    <Link to="/" className="brand">
      <img src="/react-academy.svg" alt="" width="40" height="40" />
      <span><strong>React Academy</strong><small>TRAINING PORTAL</small></span>
    </Link>
  );
}

export function CourseNav({ onNavigate, label }) {
  return (
    <nav className="course-nav" aria-label={label}>
      {links.map(({ path, label: linkLabel, Icon, end }) => (
        <NavLink key={path} to={path} end={end ?? path === '/'} onClick={onNavigate}>
          <Icon size={19} /> <span>{linkLabel}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <Brand />
      <div className="side-nav-group">
        <p className="eyebrow side-label">Workspace</p>
        <CourseNav label="Course navigation" />
      </div>
      <div className="sidebar-footer">
        <div className="course-stamp">
          <span className="stamp-icon"><Code2 size={17} /></span>
          <span><strong>React JS Series</strong><small>3 parts done · Part 4 in progress</small></span>
        </div>
      </div>
    </aside>
  );
}