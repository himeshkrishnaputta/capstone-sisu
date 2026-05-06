// src/pages/About.jsx

function About() {
  return (
    <div className="about-page page-top">

      {/* Hero Banner */}
      <div className="about-hero">
        <div className="about-hero-bg" />
        <div className="about-hero-content">
          <p className="section-label">— Our Story</p>
          <h1 className="about-title">Built on<br /><span>Resilience</span></h1>
          <p className="about-hero-sub">
            SISU is not just a clothing brand. It is a philosophy rooted in the
            ancient Finnish concept of inner strength — the ability to push through
            hardship with quiet, unbreakable determination.
          </p>
        </div>
      </div>

      {/* What Is SISU */}
      <div className="about-section about-intro">
        <div className="about-text-block">
          <p className="section-label">— The Word</p>
          <h2 className="about-heading">What is SISU?</h2>
          <p className="about-body">
            <em>Sisu</em> (pronounced <strong>see-soo</strong>) is a Finnish word with no direct
            English translation. It describes a unique combination of grit, determination,
            resilience, and courage — particularly in the face of extreme adversity. It is
            the ability to act rationally, even when the odds are against you.
          </p>
          <p className="about-body">
            The Finns have lived by this concept for centuries — surviving brutal winters,
            defending their land, and building one of the world's most respected societies.
            SISU is in their DNA. We wear it on ours.
          </p>
        </div>
        <div className="about-quote-block">
          <blockquote className="about-quote">
            "Sisu is not something you are born with. It is something you build,
            thread by thread, choice by choice."
          </blockquote>
          <span className="about-quote-attr">— SISU Apparel Co.</span>
        </div>
      </div>

      {/* Our Mission */}
      <div className="about-dark-band">
        <div className="about-mission">
          <p className="section-label">— Why We Exist</p>
          <h2 className="about-heading" style={{ color: "var(--white)" }}>Our Mission</h2>
          <p className="about-body" style={{ color: "rgba(245,245,240,0.7)", maxWidth: "680px", margin: "0 auto" }}>
            We create apparel for people who refuse to settle. Whether you are an athlete,
            a creator, a builder, or simply someone who shows up every single day — SISU is
            for you. Our clothes are designed to match the intensity of the life you live:
            durable, refined, and quietly confident.
          </p>
        </div>
      </div>

      {/* Our Values */}
      <div className="about-section">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p className="section-label">— What We Stand For</p>
          <h2 className="about-heading">Our Values</h2>
        </div>
        <div className="about-values-grid">
          {[
            {
              icon: "🧵",
              title: "Uncompromising Quality",
              body: "Every garment starts with fabric selection. We use 400–500gsm ring-spun cotton, reinforced seams, and dye processes that keep colour locked in wash after wash. We never cut corners because our customers never do either.",
            },
            {
              icon: "🌍",
              title: "Responsible Sourcing",
              body: "We work only with manufacturers who pay fair wages and maintain safe conditions. Our packaging is 100% recyclable and our goal is to be carbon-neutral by 2027. Resilience means protecting the world we live in.",
            },
            {
              icon: "🤝",
              title: "Community First",
              body: "SISU was built in community — athletes, artists, entrepreneurs, and everyday warriors who push their limits. A portion of every sale goes toward youth mentorship programmes across India.",
            },
            {
              icon: "🔥",
              title: "Relentless Craft",
              body: "Each drop is small. Each piece is intentional. We would rather make 500 perfect hoodies than 5,000 average ones. Our team obsesses over every stitch, every silhouette, every label.",
            },
          ].map((v) => (
            <div key={v.title} className="about-value-card">
              <div className="about-value-icon">{v.icon}</div>
              <h3 className="about-value-title">{v.title}</h3>
              <p className="about-value-body">{v.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="about-section about-timeline-section">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p className="section-label">— How We Got Here</p>
          <h2 className="about-heading">Our Journey</h2>
        </div>
        <div className="about-timeline">
          {[
            { year: "2022", event: "Founded in a small studio in Bangalore with one hoodie design and a dream." },
            { year: "2023", event: "First 500-unit drop sells out in 48 hours. Community begins to form." },
            { year: "2024", event: "Expanded to 6 core products. Partnered with 3 ethical manufacturers." },
            { year: "2025", event: "Reached 10,000+ customers across India. Launched youth mentorship fund." },
            { year: "2026", event: "Summer drop launches. International shipping begins. The movement grows." },
          ].map((t, ) => (
            <div key={t.year} className="timeline-item">
              <div className="timeline-year">{t.year}</div>
              <div className="timeline-line" />
              <div className="timeline-event">{t.event}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="about-cta">
        <p className="section-label">— Join The Movement</p>
        <h2 className="about-heading" style={{ color: "var(--white)" }}>Wear Your SISU</h2>
        <p className="about-body" style={{ color: "rgba(245,245,240,0.65)", marginBottom: "2rem" }}>
          Every piece you wear is a statement. A quiet declaration that you don't quit.
        </p>
        <a className="btn-primary" href="/products">Shop the Collection →</a>
      </div>

    </div>
  );
}

export default About;
