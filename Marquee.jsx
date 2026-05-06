// src/components/Marquee.jsx

const ITEMS = [
  "Free shipping over ₹2999", "·",
  "100% Premium Cotton", "·",
  "Crafted in Resilience", "·",
  "New Drop: Summer '26", "·",
  "Free Returns", "·",
];

function Marquee() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {doubled.map((text, i) => (
          <span key={i} className="marquee-item">{text}</span>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
