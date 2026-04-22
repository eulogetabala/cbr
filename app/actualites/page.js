import Link from "next/link";

export default function Actualites() {
  const articles = [
    {
      title: "Participation à la réforme de la Loi Forestière n°33-2020.",
      date: "23 Sep 2020",
      category: "Recherche & Blog",
      desc: "Analyse des implications de la nouvelle réglementation pour les concessions en Afrique Centrale.",
      imagePlaceholder: "/10.jpeg"
    },
    {
      title: "Appui à la mise en place d’un système national de traçabilité.",
      date: "23 Sep 2020",
      category: "Actualités Pro",
      desc: "Découvrez comment CBR soutient le ministère dans la digitalisation des processus de contrôle, améliorant ainsi la transparence de la filière.",
      imagePlaceholder: "/11.jpeg"
    },
    {
      title: "Formation des PME forestières locales sur la légalité du bois.",
      date: "23 Sep 2020",
      category: "Formation",
      desc: "Retour sur notre dernier séminaire de formation dédié aux PME, abordant les enjeux de la légalité APV-FLEGT.",
      imagePlaceholder: "/1.jpeg"
    }
  ];

  return (
    <main style={{ paddingTop: "80px", backgroundColor: "var(--cbr-birch-white)", minHeight: "100vh" }}>
      {/* Blog Hero */}
      <section className="section-padding" style={{ backgroundColor: "var(--cbr-forest-dark)", color: "var(--cbr-pure-white)" }}>
        <div className="container">
          <div className="animate-fade-up" style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
            <span className="text-gold" style={{ textTransform: "uppercase", letterSpacing: "2px", fontWeight: "600", display: "block", marginBottom: "1rem" }}>Actualités & Insights</span>
            <h1 className="text-white" style={{ marginBottom: "1.5rem" }}>Restez informés sur<br/>la filière forêt-bois.</h1>
            <p style={{ color: "rgba(255, 255, 255, 0.8)", fontSize: "1.15rem" }}>
              Découvrez les dernières avancées réglementaires, nos interventions sur le terrain et les actualités du secteur.
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2.5rem' }}>
            {articles.map((art, idx) => (
              <article key={idx} className="bento-card hover-lift animate-fade-up" style={{ padding: "0", overflow: "hidden", display: "flex", flexDirection: "column", height: "100%", animationDelay: `${(idx + 1) * 100}ms` }}>
                
                {/* Image Placeholder */}
                <div style={{ height: "220px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <img src={art.imagePlaceholder} alt={art.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                
                <div style={{ padding: "2rem", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--cbr-earth-gold)', fontWeight: '600', textTransform: "uppercase", letterSpacing: "1px" }}>{art.category}</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--cbr-text-muted)' }}>{art.date}</span>
                  </div>
                  
                  <h3 style={{ margin: "0 0 1rem", fontSize: "1.25rem", lineHeight: "1.4" }}>{art.title}</h3>
                  <p style={{ color: 'var(--cbr-text-muted)', fontSize: "0.95rem", marginBottom: "1.5rem", flexGrow: 1 }}>{art.desc}</p>
                  
                  <Link href={`#`} style={{ color: 'var(--cbr-forest-dark)', fontWeight: '600', display: "inline-flex", alignItems: "center", gap: "8px", borderTop: "1px solid rgba(0,0,0,0.05)", paddingTop: "1rem" }}>
                    Lire l’article <span className="hover-arrow">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="section-padding" style={{ backgroundColor: "var(--cbr-forest-light)" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <div className="bento-card" style={{ maxWidth: "800px", margin: "0 auto", padding: "4rem 2rem", backgroundColor: "var(--cbr-pure-white)" }}>
            <h2 style={{ marginBottom: "1rem" }}>Un projet ou une question ?</h2>
            <p className="text-muted" style={{ marginBottom: "2rem" }}>
              Nos experts sont à votre écoute pour vous accompagner dans vos réflexions stratégiques et techniques.
            </p>
            <Link href="/contact" className="btn btn-primary" style={{ padding: "12px 32px" }}>Contactez-nous</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
