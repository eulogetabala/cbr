"use client";

import Link from "next/link";

export default function APropos() {
  return (
    <main style={{ paddingTop: "80px", backgroundColor: "var(--cbr-birch-white)" }}>
      {/* Hero Section for About */}
      <section className="section-padding" style={{ 
        backgroundImage: "linear-gradient(rgba(6, 33, 17, 0.8), rgba(6, 33, 17, 0.8)), url('/4.jpeg')", 
        backgroundSize: 'cover', 
        backgroundPosition: 'center',
        padding: '120px 0',
        color: "var(--cbr-pure-white)" 
      }}>
        <div className="container" style={{ textAlign: "center" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto" }} className="animate-fade-up">
            <span className="text-gold" style={{ textTransform: "uppercase", letterSpacing: "2px", fontWeight: "600", display: "block", marginBottom: "1rem" }}>Expertise & Passion</span>
            <h1 className="text-white" style={{ marginBottom: "1rem" }}>Défendre la gestion<br/><span className="text-gold">durable des forêts</span></h1>
          </div>
        </div>
      </section>

      {/* History & Mission Section */}
      <section className="section-padding" style={{ backgroundColor: "var(--cbr-pure-white)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }} className="about-split-container">
            <div className="animate-fade-left">
              <h2 style={{ marginBottom: "2rem" }}>Notre Histoire & Vision</h2>
              <p className="text-muted" style={{ marginBottom: "1.5rem", fontSize: "1.1rem", lineHeight: "1.8" }}>
                Fondé en <strong>2018 à Brazzaville</strong>, Congo Bois Responsable (CBR) est né de la volonté de promouvoir une gestion responsable des ressources forestières du Bassin du Congo.
              </p>
              <p className="text-muted" style={{ marginBottom: "1.5rem", fontSize: "1.1rem", lineHeight: "1.8" }}>
                Nous intervenons comme partenaire technique auprès des institutions publiques, bailleurs internationaux et entreprises privées pour renforcer la gouvernance forestière et améliorer la traçabilité des produits bois.
              </p>
              <div style={{ borderLeft: "4px solid var(--cbr-earth-gold)", paddingLeft: "1.5rem", margin: "2rem 0" }}>
                <h4 style={{ color: "var(--cbr-forest-medium)", marginBottom: "0.5rem" }}>Ma Mission :</h4>
                <p style={{ fontStyle: "italic", color: "var(--cbr-text-main)" }}>
                  "Accompagner les acteurs de la filière forêt-bois dans la mise en conformité légale, environnementale et sociale, tout en améliorant leur compétitivité et leur impact sur les communautés locales."
                </p>
              </div>
            </div>
            <div className="animate-fade-right" style={{ height: "450px", borderRadius: "20px", overflow: "hidden", boxShadow: "var(--shadow-lg)" }}>
              <img src="/13.jpg" alt="Gestion Durable" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding" style={{ backgroundColor: "var(--cbr-forest-light)" }}>
        <div className="container">
          <h2 style={{ textAlign: "center", marginBottom: "3rem" }}>Nos Valeurs Fondamentales</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "2rem" }}>
            {[
              { t: "Responsabilité", d: "Engagement indéfectible envers la durabilité et la légalité du bois.", i: "🌳" },
              { t: "Transparence", d: "Conformité et traçabilité comme piliers de la gouvernance forestière.", i: "🔍" },
              { t: "Innovation", d: "Intégration d’outils SIG et d’approches modernes de certification.", i: "🚀" },
              { t: "Partenariat", d: "Collaboration étroite avec les acteurs publics, privés et communautaires.", i: "🤝" }
            ].map((v, i) => (
              <div key={i} className="bento-card" style={{ padding: "2.5rem", textAlign: "center" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{v.i}</div>
                <h4 style={{ marginBottom: "1rem", color: "var(--cbr-forest-medium)" }}>{v.t}</h4>
                <p className="text-muted" style={{ fontSize: "0.95rem" }}>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Spotlight Section */}
      <section className="section-padding" style={{ backgroundColor: "var(--cbr-pure-white)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "4rem", alignItems: "start" }} className="about-split-container">
            <div className="animate-fade-up">
              <div style={{ position: "relative", marginBottom: "2rem" }}>
                <div style={{ width: "100%", height: "450px", borderRadius: "20px", overflow: "hidden", boxShadow: "var(--shadow-lg)" }}>
                  {/* Note: In a real project, we'd use a photo of Mr. Mboulafini here */}
                  <img src="/5.jpeg" alt="Maximin MBOULAFINI" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ position: "absolute", bottom: "-20px", left: "20px", right: "20px", backgroundColor: "var(--cbr-forest-medium)", color: "white", padding: "1.5rem", borderRadius: "10px", boxShadow: "var(--shadow-soft)" }}>
                  <h3 style={{ color: "white", margin: 0 }}>Maximin MBOULAFINI</h3>
                  <span style={{ fontSize: "0.9rem", opacity: 0.8 }}>Directeur Exécutif - Expert Senior</span>
                </div>
              </div>
            </div>
            
            <div className="animate-fade-up">
              <h2 style={{ marginBottom: "1.5rem" }}>L’Expert Principal</h2>
              <p className="text-muted" style={{ fontSize: "1.1rem", marginBottom: "2rem" }}>
                Ingénieur des Techniques Forestières (Université Marien Ngouabi) et titulaire d’un Master en Qualité, Sécurité, Environnement (IGEDD), M. Mboulafini apporte plus de <strong>25 ans d’expérience</strong> terrain dans le Bassin du Congo.
              </p>
              
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
                <div>
                  <h4 style={{ color: "var(--cbr-forest-medium)", borderBottom: "2px solid var(--cbr-earth-gold)", paddingBottom: "5px", marginBottom: "1rem" }}>Parcours</h4>
                  <ul style={{ padding: 0, listStyle: "none", color: "var(--cbr-text-muted)", fontSize: "0.95rem" }}>
                    <li style={{ marginBottom: "8px" }}>• Expert senior filière forêt-bois</li>
                    <li style={{ marginBottom: "8px" }}>• Consultant AFD, UE, EFI, ATIBT</li>
                    <li style={{ marginBottom: "8px" }}>• Formateur en législation environnementale</li>
                  </ul>
                </div>
                <div>
                  <h4 style={{ color: "var(--cbr-forest-medium)", borderBottom: "2px solid var(--cbr-earth-gold)", paddingBottom: "5px", marginBottom: "1rem" }}>Expertises Clés</h4>
                  <ul style={{ padding: 0, listStyle: "none", color: "var(--cbr-text-muted)", fontSize: "0.95rem" }}>
                    <li style={{ marginBottom: "8px" }}>• Audit FLEGT & Certification FSC</li>
                    <li style={{ marginBottom: "8px" }}>• Analyse de la légalité du bois</li>
                    <li style={{ marginBottom: "8px" }}>• Gouvernance & SIG</li>
                  </ul>
                </div>
              </div>

              <div style={{ marginTop: "3rem", backgroundColor: "var(--cbr-birch-white)", padding: "2.5rem", borderRadius: "15px" }}>
                <h4 style={{ marginBottom: "1.5rem", color: "var(--cbr-forest-dark)" }}>Missions & Réalisations pour :</h4>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", fontSize: "0.9rem", color: "var(--cbr-text-muted)" }}>
                  <div style={{ display: "flex", gap: "10px" }}><span className="text-gold">★</span> AFD (Agence Française de Développement)</div>
                  <div style={{ display: "flex", gap: "10px" }}><span className="text-gold">★</span> UE (Union Européenne)</div>
                  <div style={{ display: "flex", gap: "10px" }}><span className="text-gold">★</span> EFI (European Forest Institute)</div>
                  <div style={{ display: "flex", gap: "10px" }}><span className="text-gold">★</span> ATIBT & TEREA</div>
                  <div style={{ display: "flex", gap: "10px" }}><span className="text-gold">★</span> OBBOIS, SOFRECO, SALVA TERRA</div>
                </div>
                
                <h4 style={{ marginTop: "2rem", marginBottom: "1rem", color: "var(--cbr-forest-dark)" }}>Projets Récents :</h4>
                <ul style={{ padding: 0, listStyle: "none", fontSize: "0.9rem" }}>
                  <li style={{ marginBottom: "8px" }}>- <strong>Audit AIS-FLEGT (2022–2025)</strong> : Audit indépendant du SVL au Congo.</li>
                  <li style={{ marginBottom: "8px" }}>- <strong>Marché Domestique (2023–2024)</strong> : Études pour TEREA/AFD.</li>
                  <li style={{ marginBottom: "8px" }}>- <strong>ARISE Industrial Platform</strong> : Étude prospective (2022–2023).</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding" style={{ backgroundColor: "var(--cbr-forest-dark)", color: "var(--cbr-pure-white)", textAlign: "center" }}>
        <div className="container">
          <h2 className="text-white" style={{ marginBottom: "1rem" }}>Besoin d'une expertise certifiée ?</h2>
          <p style={{ color: "rgba(255,255,255,0.7)", maxWidth: "600px", margin: "0 auto 2rem" }}>
            Profitez de l'expérience de M. Mboulafini et de son équipe pour vos projets de gestion durable.
          </p>
          <Link href="/contact" className="btn btn-gold">
            Contacter le bureau
          </Link>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 900px) {
          .about-split-container {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </main>
  );
}
