/** Full-screen yellow menu for phones and tablets. */
import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { Logo } from "./Logo";
import { menuCopy } from "@/data/site";

export function MobileMenu({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);
  return (
    <div className="mobile-menu menu-wave" id="mobile-menu">
      <div className="mobile-menu__top">
        <Logo />
        <button type="button" className="icon-button btn-fx" onClick={onClose} aria-label="Close menu"><X className="icon-lg" /></button>
      </div>
      <nav className="mobile-menu__nav" aria-label="Mobile">
        <ul>
          {navLinks.map((l, i) => (
            <li key={l.to} className="menu-item" style={{ ["--i" as string]: i }}>
              <Link to={l.to} onClick={onClose}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className="mobile-menu__tagline menu-item" style={{ ["--i" as string]: navLinks.length }}>{menuCopy.tagline}</p>
    </div>
  );
}
