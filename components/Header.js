"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import './header.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="contact-info">
            <span>Certification & Expertise Forestière en Afrique Centrale</span>
          </div>
          <div className="localisation-info">
            <span>contact@congoboisresponsable.com</span>
          </div>
        </div>
      </div>
      
      <div className="navbar-wrapper">
        <nav className="navbar container">
          <Link href="/" className="logo-container">
            <img src="/2.jpeg" alt="CBR Logo" className="logo-img" />
          </Link>

          <button 
            className={`mobile-menu-btn ${isMenuOpen ? 'active' : ''}`} 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
            <li>
              <Link href="/" className={pathname === '/' ? 'active' : ''}>
                Accueil
              </Link>
            </li>
            <li>
              <Link href="/a-propos" className={pathname === '/a-propos' ? 'active' : ''}>
                À propos
              </Link>
            </li>
            <li>
              <Link href="/services" className={pathname?.startsWith('/services') ? 'active' : ''}>
                Services
              </Link>
            </li>
            <li>
              <Link href="/actualites" className={pathname?.startsWith('/actualites') ? 'active' : ''}>
                Actualités
              </Link>
            </li>
            <li className="nav-cta-item">
              <Link href="/contact" className="btn btn-primary nav-cta">
                Contactez-nous
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
