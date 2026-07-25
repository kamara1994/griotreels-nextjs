const stats = [
  ["3", "Original launch series"],
  ["1", "Official TikTok destination"],
  ["Draft", "Review-first posting"],
  ["0", "User data sold or shared"],
];

export default function Stats() {
  return (
    <section className="section stats-section">
      <div className="section-inner">
        <div className="stats-grid">
          {stats.map(([value, label]) => (
            <div className="stat-item fade-up" key={label}>
              <div className="stat-value">{value}</div>
              <div className="stat-label">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
