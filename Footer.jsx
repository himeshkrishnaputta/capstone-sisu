// src/components/Footer.jsx

const LINKS = {
  Shop: ["All Products", "Tops", "Bottoms", "Accessories", "New Arrivals"],
  Company: ["Our Story", "Lookbook", "Sustainability", "Journal", "Careers"],
  Support: ["FAQ", "Shipping Policy", "Returns", "Size Guide", "Contact"],
};

function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-brand">
          <div className="footer-logo">SISU</div>
          <p className="footer-tagline">
            Built for those who endure.<br />
            Crafted in resilience, worn with pride.
          </p>
        </div>

        {Object.entries(LINKS).map(([heading, items]) => (
          <div key={heading} className="footer-col">
            <h4>{heading}</h4>
            <ul>
              {items.map((l) => <li key={l}>{l}</li>)}
            </ul>
          </div>
        ))}
      </footer>

      <div className="footer-bottom">
        © 2026 SISU Apparel Co. — Crafted in Resilience. All rights reserved.
      </div>
    </>
  );
}

export default Footer;
