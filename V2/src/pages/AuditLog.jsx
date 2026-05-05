import Card from '../components/Card.jsx';
import DataTable from '../components/DataTable.jsx';

function AuditLog({ data }) {
  return (
    <Card>
      <div className="section-head">
        <div>
          <p className="eyebrow">System trace</p>
          <h2>Audit log</h2>
        </div>
      </div>
      <DataTable
        columns={[
          { key: 'timestamp', label: 'Time' },
          { key: 'actor', label: 'Actor' },
          { key: 'action', label: 'Action' },
          { key: 'entity', label: 'Entity' },
          { key: 'entityId', label: 'Record' },
          { key: 'summary', label: 'Summary' }
        ]}
        rows={data.auditEvents}
      />
    </Card>
  );
}

export default AuditLog;
