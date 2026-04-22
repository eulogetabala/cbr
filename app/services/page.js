"use client";

import Link from "next/link";

export default function Services() {
  const servicesList = [
    {
      title: "Audit et certification forestière",
      desc: "Accompagnement complet pour la conformité et la certification internationale.",
      items: [
        "Audits selon les grilles FLEGT, RBUE/RDUE, FSC, ISO 19011.",
        "Évaluation de la conformité légale et environnementale."
      ],
      icon: "📋",
      img: "/10.jpeg"
    },
    {
      title: "Aménagement et gestion durable",
      desc: "Solutions techniques pour une exploitation pérenne et responsable.",
      items: [
        "Élaboration et suivi des plans d’aménagement forestier.",
        "Formation et appui aux directions départementales des forêts."
      ],
      icon: "🌱",
      img: "/12.jpg"
    },
    {
      title: "Études techniques et environnementales",
      desc: "Analyses de terrain et outils SIG pour la préservation des écosystèmes.",
      items: [
        "Études d’impact environnemental et social (EIES).",
        "Cartographie SIG, suivi écologique, inventaires forestiers."
      ],
      icon: "🌍",
      img: "/7.jpeg"
    },
    {
      title: "Appui institutionnel et formation",
      desc: "Renforcement des capacités des cadres et techniciens du secteur.",
      items: [
        "Formation des cadres forestiers (ENSAF, DGEF, DDEF).",
        "Conception d’outils et de manuels de gouvernance forestière."
      ],
      icon: "🏛️",
      img: "/6.jpeg"
    },
    {
      title: "Conseil stratégique & chaîne de valeur",
      desc: "Optimisation économique et valorisation locale de la filière bois.",
      items: [
        "Études économiques et de compétitivité du secteur bois.",
        "Appui à la transformation locale et au marché domestique."
      ],
      icon: "📈",
      img: "/13.jpg"
    }
  ];

  return (
    <main style={{ paddingTop: "80px" }}>
      {/* Hero Services */}
      <section className="section-padding" style={{ 
        backgroundImage: "linear-gradient(rgba(0, 48, 24, 0.9), rgba(0, 48, 24, 0.9)), url('/4.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "var(--cbr-pure-white)",
        textAlign: "center"
      }}>
        <div className="container">
          <div className="animate-fade-up">
            <span className="text-gold" style={{ textTransform: "uppercase", letterSpacing: "2px", fontWeight: "600", display: "block", marginBottom: "1rem" }}>Expertise certifiée</span>
            <h1 className="text-white" style={{ marginBottom: "1.5rem" }}>Services sur mesure pour<br/>la filière forêt-bois</h1>
            <p style={{ color: "rgba(255, 255, 255, 0.8)", maxWidth: "700px", margin: "0 auto", fontSize: "1.15rem" }}>
              CBR propose une gamme complète de services d'ingénierie et de conseil pour répondre aux défis de la gestion forestière moderne en Afrique centrale.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Services Section */}
      <section className="section-padding" style={{ backgroundColor: "var(--cbr-birch-white)" }}>
        <div className="container">
          <div style={{ display: 'grid', gap: '4rem' }}>
            {servicesList.map((srv, idx) => (
              <div key={idx} className="animate-fade-up" style={{ 
                display: "grid", 
                gridTemplateColumns: idx % 2 === 0 ? "1fr 1.2fr" : "1.2fr 1fr", 
                gap: "4rem", 
                alignItems: "center",
                backgroundColor: "var(--cbr-pure-white)",
                borderRadius: "30px",
                overflow: "hidden",
                boxShadow: "var(--shadow-soft)"
              }}>
                {idx % 2 === 0 ? (
                  <>
                    <div style={{ height: "100%", minHeight: "400px" }}>
                      <img src={srv.img} alt={srv.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                    <div style={{ padding: "4rem" }}>
                      <div style={{ fontSize: "3rem", marginBottom: "1.5rem" }}>{srv.icon}</div>
                      <h2 style={{ marginBottom: "1.5rem" }}>{srv.title}</h2>
                      <p style={{ fontSize: "1.1rem", color: "var(--cbr-text-main)", marginBottom: "2rem" }}>{srv.desc}</p>
                      <ul style={{ padding: 0, listStyle: "none" }}>
                        {srv.items.map((item, i) => (
                          <li key={i} style={{ display: "flex", gap: "12px", marginBottom: "12px", color: "var(--cbr-text-muted)" }}>
                            <span style={{ color: "var(--cbr-earth-gold)" }}>✔</span> {item}
                          </li>
                        ))}
                      </ul>
                      <Link href="/contact" className="btn btn-outline" style={{ marginTop: "2rem" }}>Demander un devis</Link>
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ padding: "4rem" }}>
                      <div style={{ fontSize: "3rem", marginBottom: "1.5rem" }}>{srv.icon}</div>
                      <h2 style={{ marginBottom: "1.5rem" }}>{srv.title}</h2>
                      <p style={{ fontSize: "1.1rem", color: "var(--cbr-text-main)", marginBottom: "2rem" }}>{srv.desc}</p>
                      <ul style={{ padding: 0, listStyle: "none" }}>
                        {srv.items.map((item, i) => (
                          <li key={i} style={{ display: "flex", gap: "12px", marginBottom: "12px", color: "var(--cbr-text-muted)" }}>
                            <span style={{ color: "var(--cbr-earth-gold)" }}>✔</span> {item}
                          </li>
                        ))}
                      </ul>
                      <Link href="/contact" className="btn btn-outline" style={{ marginTop: "2rem" }}>Demander un devis</Link>
                    </div>
                    <div style={{ height: "100%", minHeight: "400px" }}>
                      <img src={srv.img} alt={srv.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="section-padding" style={{ backgroundColor: "var(--cbr-forest-dark)", color: "white", textAlign: "center" }}>
        <div className="container">
          <h2 className="text-white" style={{ marginBottom: "1.5rem" }}>Engagement pour un bois 100% responsable</h2>
          <p style={{ maxWidth: "700px", margin: "0 auto 2.5rem", color: "rgba(255,255,255,0.8)" }}>
            Nos experts vous aident à transformer les contraintes environnementales en véritables atouts compétitifs.
          </p>
          <Link href="/contact" className="btn btn-gold">Démarrer une mission avec CBR</Link>
        </div>
      </section>
    </main>
  );
}
