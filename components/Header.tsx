"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Bookmark, Menu, X } from "lucide-react";
import { useSavedCafes } from "@/components/SavedCafesProvider";
import Tumbler from "@/components/Tumbler";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { saved } = useSavedCafes();
  const count = Object.keys(saved).length;

  function closeMenu() { setMenuOpen(false); }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="topbar">
        <Link href="/" className="brand" aria-label="BrewMap home" onClick={closeMenu}>
          <Tumbler size={26} />
          <span>brewmap</span>
        </Link>

        <nav id="site-nav" className={`site-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          <Link href="/discover" aria-current={pathname.startsWith("/discover") ? "page" : undefined} onClick={closeMenu}>Discover</Link>
          <Link href="/explore" aria-current={pathname === "/explore" ? "page" : undefined} onClick={closeMenu}>Explore</Link>
          <Link href="/#neighbourhoods" onClick={closeMenu}>Neighbourhoods</Link>
          <Link href="/#about" onClick={closeMenu}>About</Link>
        </nav>

        <div className="header-actions">
          <Link href="/saved" className="saved-link" aria-label={`Saved cafés, ${count} saved`} aria-current={pathname === "/saved" ? "page" : undefined} onClick={closeMenu}>
            <Bookmark size={18} strokeWidth={1.5} fill={count ? "currentColor" : "none"} aria-hidden="true" />
            <span className="saved-link-label">Saved</span>
            {count > 0 && <span className="saved-link-count">{count}</span>}
          </Link>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="site-nav">
            {menuOpen ? <X size={20} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.5} aria-hidden="true" />}
          </button>
        </div>
      </header>
    </>
  );
}
