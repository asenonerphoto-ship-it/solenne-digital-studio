/** Desktop navigation in the header (hidden below 1280px). */
import { Link } from "@tanstack/react-router";
import { navLinks } from "@/data/navigation";


export function MainNav() {
  return (
    <nav className="main-nav" aria-label="Main">
      <ul>
        {navLinks.map((l) => (
          <li key={l.to}><Link to={l.to} className="nav-link">{l.label}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
