import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Immersive Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={`container ${styles.heroContainer}`}>
          <div className={`${styles.heroContent} animate-fade-up`}>
            <span className={styles.heroBadge}>Bureau d'études spécialisé</span>
            <h1 className={styles.heroTitle}>
              Pour une gestion durable, légale et responsable des forêts du Congo.
            </h1>
            <p className={styles.heroText}>
              Congo Bois Responsable (CBR) accompagne les acteurs publics et privés vers une exploitation durable, compétitive et respectueuse des normes internationales.
            </p>
            <div className={styles.heroButtons}>
              <Link href="/a-propos" className="btn btn-primary">
                En savoir plus
              </Link>
              <Link href="/services" className="btn btn-outline-white glass">
                Nos Services
              </Link>
            </div>
          </div>
        </div>
        <div className={styles.heroScrollIndicator}>
          <span>Découvrir</span>
          <div className={styles.scrollLine}></div>
        </div>
      </section>

      {/* About Section - Restructured */}
      <section className={`section-padding ${styles.aboutSection}`}>
        <div className="container">
          
          {/* Bloc 1: Split View */}
          <div className={styles.aboutSplit}>
            <div className={`${styles.aboutImageSide} animate-fade-left`}>
              <img src="/12.jpg" alt="Exploitation Forestière Responsable" />
            </div>
            <div className={`${styles.aboutTextSide} animate-fade-right`}>
              <span className="text-gold" style={{ textTransform: "uppercase", letterSpacing: "2px", fontWeight: "600", marginBottom: "1rem", display: "block" }}>Qui sommes-nous ?</span>
              <h2>Congo Bois Responsable</h2>
              <p>
                Un bureau d’études congolais spécialisé dans l’appui technique, la conformité légale et environnementale, ainsi que la certification des entreprises de la filière forêt-bois.
              </p>
              <div style={{ marginTop: "2rem" }}>
                <Link href="/a-propos" className="btn btn-primary">En savoir plus sur nous</Link>
              </div>
            </div>
          </div>

          {/* Bloc 2: Mission & Expertise Grid */}
          <div className={styles.aboutGridRow}>
            <div className="bento-card hover-lift animate-fade-up">
              <span className={styles.bentoIcon}>🌳</span>
              <h4>Notre Mission</h4>
              <p>Accompagner les acteurs publics et privés vers une exploitation durable, compétitive et respectueuse des normes (APV-FLEGT, FSC, RBUE/RDUE).</p>
            </div>
            
            <div className="bento-card hover-lift animate-fade-up" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.95), rgba(255,255,255,0.95)), url('/13.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
              <span className={styles.bentoIcon}>📐</span>
              <h4>Notre Expertise</h4>
              <p>Créé et dirigé par M. Maximin Mboulafini, ingénieur forestier et expert reconnu avec plus de 25 ans d’expérience dans le Bassin du Congo.</p>
            </div>
          </div>

        </div>
      </section>

      {/* Impact Banner */}
      <section className={styles.impactBanner}>
        <div className="container">
          <div className={styles.impactContent}>
            <h2>Préserver le Bassin du Congo,<br/>pilier vert de la planète.</h2>
            <p>
              À travers des outils modernes et des partenariats solides, CBR accompagne les entreprises, les institutions et les communautés.
            </p>
            <Link href="/contact" className="btn btn-gold" style={{marginTop: '2rem'}}>
              Agir avec nous pour la durabilité
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className={`section-padding ${styles.servicesSection}`}>
        <div className="container">
          <div className="animate-fade-up" style={{ marginBottom: "3rem" }}>
            <span className="text-gold" style={{ textTransform: "uppercase", letterSpacing: "2px", fontWeight: "600", display: "block", marginBottom: "0.5rem" }}>Nos Solutions</span>
            <h2 style={{ fontSize: "2.5rem" }}>Domaines d’Intervention</h2>
          </div>
          
          <div className={styles.accordionContainer}>
            {[
              { 
                title: "Audit et certification", 
                desc: "Préparation aux standards de durabilité (FSC, légalité) et accompagnement aux audits.", 
                icon: "📋", 
                img: "/10.jpeg" 
              },
              { 
                title: "Études techniques", 
                desc: "Analyses environnementales poussées pour garantir l'intégrité des écosystèmes forestiers.", 
                icon: "🌍", 
                img: "/7.jpeg" 
              },
              { 
                title: "Gestion Durable", 
                desc: "Élaboration et suivi des plans d'aménagement pour une performance durable.", 
                icon: "🌱", 
                img: "/12.jpg" 
              },
              { 
                title: "Appui Institutionnel", 
                desc: "Renforcement des capacités et conception de politiques sectorielles personnalisées.", 
                icon: "🏛️", 
                img: "/6.jpeg" 
              },
              { 
                title: "Conseil Stratégique", 
                desc: "Optimisation de la chaîne de valeur et études de marché pour la filière bois.", 
                icon: "📈", 
                img: "/13.jpg" 
              },
            ].map((srv, idx) => (
              <div key={idx} className={styles.accordionItem}>
                <div className={styles.itemBg} style={{ backgroundImage: `url('${srv.img}')` }}></div>
                <div className={styles.itemOverlay}></div>
                <div className={styles.itemCollapsedTitle}>{srv.title}</div>
                
                <div className={styles.itemContent}>
                  <div className={styles.itemExpandedContent}>
                    <div className={styles.itemIcon}>{srv.icon}</div>
                    <h3 style={{ color: "var(--cbr-pure-white)", marginBottom: "1rem", fontSize: "1.4rem" }}>{srv.title}</h3>
                    <p style={{ color: "rgba(255, 255, 255, 0.8)", marginBottom: "1.5rem", fontSize: "0.95rem" }}>
                      {srv.desc}
                    </p>
                    <Link href="/services" style={{ color: "var(--cbr-earth-gold)", fontWeight: "600", display: "flex", alignItems: "center", gap: "8px" }}>
                      En savoir plus <span className="hover-arrow">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Projects Section */}
      <section className="section-padding" style={{ backgroundColor: "var(--cbr-pure-white)" }}>
        <div className="container">
          <div className="animate-fade-up" style={{ marginBottom: "4rem", textAlign: "center" }}>
            <span className="text-gold" style={{ textTransform: "uppercase", letterSpacing: "2px", fontWeight: "600", display: "block", marginBottom: "0.5rem" }}>Réalisations</span>
            <h2 style={{ fontSize: "2.5rem" }}>Nos Projets Récents</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "2rem" }}>
            {[
              { t: "Audit Indépendant AIS-FLEGT", c: "UE / AFD", y: "2022 – 2025", d: "Audit indépendant du Système de Vérification de la Légalité au Congo." },
              { t: "Étude du marché domestique du bois", c: "TEREA / AFD", y: "2023 – 2024", d: "Analyse approfondie de la consommation locale et des circuits de transformation." },
              { t: "Étude prospective ARISE", c: "ARISE Industrial Platform", y: "2022 – 2023", d: "Étude stratégique pour l'implantation de zones industrielles spécialisées." },
              { t: "Renforcement CLFT", c: "EFI / OBBOIS", y: "2020", d: "Appui technique pour le suivi de la vérification de la légalité forestière." },
              { t: "Observation Indépendante (OI)", c: "CAGDF", y: "2014 – 2016", d: "Monitoring de la légalité forestière et publication de rapports d'observation." }
            ].map((p, i) => (
              <div key={i} className="bento-card hover-lift animate-fade-up" style={{ padding: "2.5rem", borderLeft: "5px solid var(--cbr-earth-gold)", display: "flex", flexDirection: "column", animationDelay: `${i * 100}ms` }}>
                <div style={{ color: "var(--cbr-earth-gold)", fontSize: "0.9rem", fontWeight: "700", marginBottom: "0.5rem" }}>{p.y}</div>
                <h4 style={{ fontSize: "1.25rem", marginBottom: "1rem", color: "var(--cbr-forest-dark)" }}>{p.t}</h4>
                <p className="text-muted" style={{ fontSize: "0.95rem", flexGrow: 1, marginBottom: "1.5rem" }}>{p.d}</p>
                <div style={{ fontSize: "0.80rem", fontWeight: "600", color: "var(--cbr-forest-medium)", opacity: 0.8, textTransform: "uppercase", letterSpacing: "1px" }}>
                  Partenaire : {p.c}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className={`section-padding ${styles.gallerySection}`} style={{ backgroundColor: "var(--cbr-birch-white)" }}>
        <div className="container">
          <div className="animate-fade-up" style={{ marginBottom: "3rem", textAlign: "center" }}>
            <span className="text-gold" style={{ textTransform: "uppercase", letterSpacing: "2px", fontWeight: "600", display: "block", marginBottom: "0.5rem" }}>Immersion</span>
            <h2 style={{ fontSize: "2.5rem" }}>Réalisations sur le Terrain</h2>
          </div>

          <div className={styles.galleryGrid}>
            {[
              { img: '/3.jpeg', title: 'Inventaire Forestier', desc: 'Comptage et analyse des essences.' },
              { img: '/5.jpeg', title: 'Suivi Écologique', desc: 'Préservation de la biodiversité locale.' },
              { img: '/6.jpeg', title: 'Cartographie SIG', desc: 'Outils de précision pour la gestion.' },
              { img: '/7.jpeg', title: 'Bassin du Congo', desc: 'Exploitation durable certifiée.' },
              { img: '/8.jpeg', title: 'Appui Technique', desc: 'Formation des équipes locales.' },
              { img: '/9.jpeg', title: 'Contrôle Légalité', desc: 'Vérification de la conformité FLEGT.' },
            ].map((item, idx) => (
              <div key={idx} className={`${styles.galleryItem} animate-fade-up`} style={{ animationDelay: `${idx * 100}ms` }}>
                <img src={item.img} alt={item.title} />
                <div className={styles.galleryOverlay}>
                  <div className={styles.galleryCaption}>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={`section-padding ${styles.testimonialsSection}`}>
        <div className="container">
          <h2 className="text-center" style={{marginBottom: "3rem"}}>Ce que nos clients disent</h2>
          
          <div className={styles.testimonialsGrid}>
            <div className={styles.testimonialCard}>
              <div className={styles.quoteIcon}>"</div>
              <p className={styles.quoteText}>
                CBR nous a permis d’améliorer notre conformité au standard FLEGT et d’obtenir une traçabilité complète de nos approvisionnements.
              </p>
              <div className={styles.quoteAuthor}>
                <h4>Responsable technique</h4>
                <span>Société forestière Likouala Timber</span>
              </div>
            </div>
            
            <div className={styles.testimonialCard}>
              <div className={styles.quoteIcon}>"</div>
              <p className={styles.quoteText}>
                Grâce à l’appui de CBR, notre équipe a acquis les compétences nécessaires pour piloter le suivi de nos plans d’aménagement.
              </p>
              <div className={styles.quoteAuthor}>
                <h4>Cadre de la DGEF</h4>
                <span>République du Congo</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Final CTA Section - Premium Redesign */}
      <section className={styles.finalCtaSection}>
        <div className={styles.finalCtaBg}></div>
        <div className={styles.finalCtaOverlay}></div>
        <div className="container">
          <div className={`${styles.finalCtaCard} animate-fade-up`}>
            <h2>Prêt à transformer votre<br/> <span className="text-gold">gestion forestière ?</span></h2>
            <p>
              Nos experts sont à votre disposition pour vous accompagner dans vos projets de certification, d'études techniques ou de formation.
            </p>
            <Link href="/contact" className="btn btn-gold" style={{ padding: "20px 50px", fontSize: "1.2rem" }}>
              Démarrer une collaboration
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
