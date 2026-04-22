"use client";
export default function Contact() {
  return (
    <main style={{ paddingTop: "80px", backgroundColor: "var(--cbr-birch-white)" }}>
      {/* Contact Hero */}
      <section className="section-padding" style={{ backgroundColor: "var(--cbr-forest-dark)", color: "var(--cbr-pure-white)" }}>
        <div className="container text-center">
          <div className="animate-fade-up">
            <span className="text-gold" style={{ textTransform: "uppercase", letterSpacing: "2px", fontWeight: "600", display: "block", marginBottom: "1rem" }}>Nous Joindre</span>
            <h1 className="text-white" style={{ marginBottom: "1.5rem" }}>Ouvrons le dialogue.</h1>
            <p style={{ color: "rgba(255, 255, 255, 0.8)", fontSize: "1.15rem", maxWidth: "600px", margin: "0 auto" }}>
              Que vous ayez un projet de certification, besoin d'une étude technique ou d'une formation, notre équipe d'experts est prête à vous accompagner.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="section-padding" style={{ marginTop: "-80px", position: "relative", zIndex: 10 }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '3rem' }}>
            
            {/* Contact Info Panel */}
            <div className="bento-card animate-fade-up delay-100" style={{ padding: "3rem 2.5rem" }}>
              <h2 style={{ marginBottom: "2rem", fontSize: "2rem" }}>Gardons contact</h2>
              <p className="text-muted" style={{ marginBottom: "3rem" }}>
                N’hésitez pas à nous contacter pour de plus amples informations ou pour des opportunités de partenariat en Afrique centrale.
              </p>
              
              <ul style={{ listStyle: 'none', margin: '0', padding: 0, display: "flex", flexDirection: "column", gap: "2rem" }}>
                <li style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ width: "50px", height: "50px", background: "var(--cbr-forest-light)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", flexShrink: 0 }}>
                    📍
                  </div>
                  <div>
                    <strong style={{ display: "block", color: "var(--cbr-forest-dark)", marginBottom: "4px", fontSize: "1.1rem" }}>Adresse principale</strong>
                    <p style={{ margin: 0, color: "var(--cbr-text-muted)" }}>Brazzaville – République du Congo</p>
                  </div>
                </li>
                <li style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ width: "50px", height: "50px", background: "var(--cbr-forest-light)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", flexShrink: 0 }}>
                    ✉️
                  </div>
                  <div>
                    <strong style={{ display: "block", color: "var(--cbr-forest-dark)", marginBottom: "4px", fontSize: "1.1rem" }}>Email professionnel</strong>
                    <a href="mailto:contact@congoboisresponsable.com" style={{ margin: 0, color: "var(--cbr-text-muted)", transition: "color 0.2s" }} onMouseOver={(e) => e.target.style.color="var(--cbr-earth-gold)"} onMouseOut={(e) => e.target.style.color="var(--cbr-text-muted)"}>
                      contact@congoboisresponsable.com
                    </a>
                  </div>
                </li>
                <li style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ width: "50px", height: "50px", background: "var(--cbr-forest-light)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", flexShrink: 0 }}>
                    📞
                  </div>
                  <div>
                    <strong style={{ display: "block", color: "var(--cbr-forest-dark)", marginBottom: "4px", fontSize: "1.1rem" }}>Assistance directe</strong>
                    <a href="tel:+242069448369" style={{ margin: 0, color: "var(--cbr-text-muted)", transition: "color 0.2s" }} onMouseOver={(e) => e.target.style.color="var(--cbr-earth-gold)"} onMouseOut={(e) => e.target.style.color="var(--cbr-text-muted)"}>
                      +242 06 944 83 69
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Contact Form Dashboard */}
            <div className="bento-card glass animate-fade-up delay-200" style={{ padding: "3rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <h3 style={{ marginBottom: '2rem', fontSize: '1.8rem' }}>Envoyez une demande</h3>
              <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: "500", color: "var(--cbr-forest-dark)" }}>Prénom et Nom</label>
                    <input type="text" placeholder="Jean Dupont" style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)', background: "var(--cbr-birch-white)", outline: "none", transition: "border-color 0.3s", fontFamily: "inherit" }} onFocus={(e) => e.target.style.borderColor="var(--cbr-forest-primary)"} onBlur={(e) => e.target.style.borderColor="rgba(0,0,0,0.1)"} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: "500", color: "var(--cbr-forest-dark)" }}>Email</label>
                    <input type="email" placeholder="jean@entreprise.com" style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)', background: "var(--cbr-birch-white)", outline: "none", transition: "border-color 0.3s", fontFamily: "inherit" }} onFocus={(e) => e.target.style.borderColor="var(--cbr-forest-primary)"} onBlur={(e) => e.target.style.borderColor="rgba(0,0,0,0.1)"} />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: "500", color: "var(--cbr-forest-dark)" }}>Sujet</label>
                  <input type="text" placeholder="Objet de votre message" style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)', background: "var(--cbr-birch-white)", outline: "none", transition: "border-color 0.3s", fontFamily: "inherit" }} onFocus={(e) => e.target.style.borderColor="var(--cbr-forest-primary)"} onBlur={(e) => e.target.style.borderColor="rgba(0,0,0,0.1)"} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: "500", color: "var(--cbr-forest-dark)" }}>Message</label>
                  <textarea rows="5" placeholder="Décrivez votre besoin en détail..." style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)', background: "var(--cbr-birch-white)", outline: "none", transition: "border-color 0.3s", fontFamily: "inherit", resize: "vertical" }} onFocus={(e) => e.target.style.borderColor="var(--cbr-forest-primary)"} onBlur={(e) => e.target.style.borderColor="rgba(0,0,0,0.1)"}></textarea>
                </div>
                <div style={{ marginTop: "1rem" }}>
                  <button type="submit" className="btn btn-primary" style={{ width: "100%", padding: "16px", fontSize: "1.1rem" }}>
                    Envoyer le message
                  </button>
                </div>
              </form>
            </div>

          </div>
        </div>
      </section>
      
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .container > div {
            grid-template-columns: 1fr !important;
          }
          section[style*="marginTop: -80px"] {
            margin-top: -40px !important;
          }
          form > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}} />
    </main>
  );
}
