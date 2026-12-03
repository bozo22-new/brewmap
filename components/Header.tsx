"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Bookmark, Coffee, MapPin, Menu, X } from "lucide-react";
import { useSavedCafes } from "@/components/SavedCafesProvider";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { savedIds } = useSavedCafes();
  const navClass = `site-nav${menuOpen ? " is-open" : ""}`;

  function closeMenu() { setMenuOpen(false); }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="topbar">
        <Link href="/" className="brand" aria-label="BrewMap home" onClick={closeMenu}>
          <span className="brand-mark"><Coffee size={19} aria-hidden="true" /></span>
          <span>brewmap<span className="brand-dot">.</span></span>
        </Link>

        <nav className={navClass} aria-label="Main navigation">
          <Link href="/explore" aria-current={pathname === "/explore" ? "page" : undefined} onClick={closeMenu}>Explore</Link>
          <Link href="/#neighbourhoods" onClick={closeMenu}>Neighbourhoods</Link>
          <Link href="/#about" onClick={closeMenu}>About</Link>
        </nav>

        <div className="header-actions">
          <span className="location-pill"><MapPin size={15} aria-hidden="true" /> Chennai, India</span>
          <Link href="/saved" className="icon-link" aria-label={`Saved cafés${savedIds.length ? `, ${savedIds.length} saved` : ""}`}>
            <Bookmark size={19} fill={savedIds.length ? "currentColor" : "none"} aria-hidden="true" />
            {savedIds.length > 0 && <span className="saved-indicator" aria-hidden="true" />}
          </Link>
          <Link href="/explore" className="header-cta">Find cafés <span aria-hidden="true">↗</span></Link>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </header>
    </>
  );
}
