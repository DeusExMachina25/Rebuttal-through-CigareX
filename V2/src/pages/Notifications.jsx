import Badge from '../components/Badge.jsx';
import Card from '../components/Card.jsx';
import DataTable from '../components/DataTable.jsx';

function Notifications({ data, actions }) {
  return (
    <div className="page-grid">
      <Card className="span-2">
        <div className="section-head">
          <div>
            <p className="eyebrow">Client and internal alerts</p>
            <h2>Notification center</h2>
          </div>
        </div>
        <DataTable
          columns={[
            { key: 'createdAt', label: 'Created' },
            { key: 'audience', label: 'Audience' },
            { key: 'type', label: 'Type' },
            { key: 'title', label: 'Notification' },
            { key: 'status', label: 'Status', render: (row) => <Badge>{row.status}</Badge> },
            {
              key: 'action',
              label: 'Action',
              render: (row) => (
                <button className="table-button" type="button" onClick={() => actions.markNotificationRead(row.id)}>
                  Mark read
                </button>
              )
            }
          ]}
          rows={data.notifications}
        />
      </Card>

      <Card>
        <p className="eyebrow">Events covered</p>
        <h2>Automatic triggers</h2>
        <div className="checklist">
          {[
            'Pickup scheduled',
            'Pickup completed',
            'Proof ready',
            'Invoice due',
            'Report generated',
            'Issue resolved'
          ].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default Notifications;
