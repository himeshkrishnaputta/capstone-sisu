// src/components/Values.jsx

const VALUES = [
  { icon: "🧵", name: "Premium Quality", desc: "500gsm+ fabrics. Zero compromise." },
  { icon: "📦", name: "Fast Shipping",   desc: "Dispatched within 24 hours." },
  { icon: "↩️",  name: "Free Returns",   desc: "30-day hassle-free returns." },
  { icon: "🔒", name: "Secure Checkout", desc: "End-to-end encrypted payments." },
];

function Values() {
  return (
    <div className="values">
      {VALUES.map((v) => (
        <div key={v.name} className="value-item">
          <div className="value-icon">{v.icon}</div>
          <div className="value-name">{v.name}</div>
          <div className="value-desc">{v.desc}</div>
        </div>
      ))}
    </div>
  );
}

export default Values;
