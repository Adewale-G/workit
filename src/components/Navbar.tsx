import Link from 'next/link';
import '../styles/navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-margin">
        <div className="navbar-brand">
          <span className="brand-work">work</span>
          <span className="brand-it">it</span>
        </div>
        <Link href="/apply" className="navbar-link">
          Apply for Access
        </Link>
      </div>
    </nav>
  );
}