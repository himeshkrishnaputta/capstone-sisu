// src/components/Hero.jsx

function Hero({ onShopClick }) {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <p className="hero-tag">— Finnish Spirit. Global Standards —</p>
      <h1 className="hero-title">
        SISU<br /><span>APPAREL</span>
      </h1>
      <p className="hero-sub">Resilience in every thread.</p>
      <div className="hero-actions">
        <button className="btn-primary" onClick={onShopClick}>Shop Collection</button>
        <button className="btn-ghost">Our Story</button>
      </div>
      <div className="hero-scroll">
        <div className="scroll-line" />
        Scroll
      </div>
    </section>
  );
}

export default Hero;
