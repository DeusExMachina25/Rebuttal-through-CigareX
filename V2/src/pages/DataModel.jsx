import Badge from '../components/Badge.jsx';
import Card from '../components/Card.jsx';
import DataTable from '../components/DataTable.jsx';

function DataModel({ data }) {
  const runtimeCounts = [
    { id: 'facilities', entity: 'facilities', count: data.facilities.length },
    { id: 'pickups', entity: 'pickups', count: data.pickups.length },
    { id: 'waste_batches', entity: 'waste_batches', count: data.wasteBatches.length },
    { id: 'proof_files', entity: 'proof_files', count: data.proofFiles.length },
    { id: 'digital_passports', entity: 'digital_passports', count: data.passports.length },
    { id: 'invoices', entity: 'invoices', count: data.invoices.length },
    { id: 'reports', entity: 'reports', count: data.reports.length },
    { id: 'support_cases', entity: 'support_cases', count: data.supportCases.length },
    { id: 'audit_events', entity: 'audit_events', count: data.auditEvents.length },
    { id: 'notifications', entity: 'notifications', count: data.notifications.length }
  ];

  return (
    <div className="page-grid">
      <Card className="span-2">
        <div className="section-head">
          <div>
            <p className="eyebrow">Backend blueprint</p>
            <h2>Database entities</h2>
          </div>
          <Badge>API-ready</Badge>
        </div>
        <DataTable
          columns={[
            { key: 'name', label: 'Entity' },
            { key: 'purpose', label: 'Purpose' },
            { key: 'keyFields', label: 'Key fields', render: (row) => row.keyFields.join(', ') }
          ]}
          rows={data.backendEntities.map((entity) => ({ ...entity, id: entity.name }))}
        />
      </Card>

      <Card>
        <p className="eyebrow">Current runtime</p>
        <h2>Record counts</h2>
        <div className="stack-list">
          {runtimeCounts.map((item) => (
            <article className="list-item" key={item.id}>
              <strong>{item.entity}</strong>
              <Badge>{item.count}</Badge>
            </article>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default DataModel;
