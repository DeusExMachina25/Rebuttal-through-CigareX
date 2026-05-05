import Card from './Card.jsx';

function StatCard({ label, value, helper, icon: Icon }) {
  return (
    <Card className="stat-card">
      <div className="icon-shell">
        <Icon size={20} />
      </div>
      <div>
        <p className="eyebrow">{label}</p>
        <strong>{value}</strong>
        <span>{helper}</span>
      </div>
    </Card>
  );
}

export default StatCard;
