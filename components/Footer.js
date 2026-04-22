import Link from 'next/link';
import './footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container footer-top-content">
          <div className="footer-brand">
            <div className="footer-logo-container">
              <img src="/2.jpeg" alt="CBR Logo" className="footer-logo-img" />
            </div>
            <p className="footer-mission">
              Protéger aujourd'hui, préserver demain. Nous accompagnons les acteurs forestiers dans la mise en œuvre de pratiques durables et traçables pour un avenir vert et responsable en Afrique centrale.
            </p>
          </div>
          
          <div className="footer-grid">
            <div className="footer-section">
              <h3 className="footer-title">Liens rapides</h3>
              <ul className="footer-links">
                <li><Link href="/">Accueil</Link></li>
                <li><Link href="/a-propos">À propos</Link></li>
                <li><Link href="/services">Nos Services</Link></li>
                <li><Link href="/actualites">Actualités</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>

            <div className="footer-section">
              <h3 className="footer-title">Gardons contact</h3>
              <ul className="footer-contact">
                <li>
                  <span className="contact-icon">📍</span>
                  <span className="contact-text">Brazzaville – République du Congo</span>
                </li>
                <li>
                  <span className="contact-icon">✉️</span>
                  <a href="mailto:contact@congoboisresponsable.com" className="contact-text contact-link">
                    contact@congoboisresponsable.com
                  </a>
                </li>
                <li>
                  <span className="contact-icon">📞</span>
                  <a href="tel:+242069448369" className="contact-text contact-link">
                    +242 06 944 83 69
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p className="copyright">&copy; {new Date().getFullYear()} Congo Bois Responsable. Tous droits réservés.</p>
          <div className="footer-legal">
            <Link href="/mentions-legales">Mentions légales</Link>
            <span className="separator">|</span>
            <Link href="/confidentialite">Politique de confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
