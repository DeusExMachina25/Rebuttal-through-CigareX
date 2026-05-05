import Badge from '../components/Badge.jsx';
import Card from '../components/Card.jsx';
import DataTable from '../components/DataTable.jsx';
import { downloadCsv } from '../utils/export.js';
import { formatKg } from '../utils/format.js';

function Passports({ data, actions }) {
  const passportExportColumns = [
    { label: 'Passport', value: (row) => row.id },
    { label: 'Batch', value: (row) => row.batchId },
    { label: 'Facility', value: (row) => row.facilityName },
    { label: 'Material', value: (row) => row.material },
    { label: 'Weight kg', value: (row) => row.weightKg },
    { label: 'Recycler', value: (row) => row.recycler },
    { label: 'Status', value: (row) => row.status },
    { label: 'Carbon kg', value: (row) => row.carbonKg }
  ];

  return (
    <Card>
      <div className="section-head">
        <div>
          <p className="eyebrow">Traceability</p>
          <h2>Digital waste passports</h2>
        </div>
        <button className="ghost-button" type="button" onClick={() => downloadCsv('wasteos-passports.csv', data.passports, passportExportColumns)}>Download evidence pack</button>
      </div>
      <DataTable
        columns={[
          { key: 'id', label: 'Passport' },
          { key: 'facilityName', label: 'Facility' },
          { key: 'material', label: 'Material' },
          { key: 'weightKg', label: 'Weight', render: (row) => formatKg(row.weightKg) },
          { key: 'recycler', label: 'Recycler' },
          { key: 'status', label: 'Status', render: (row) => <Badge>{row.status}</Badge> },
          {
            key: 'action',
            label: 'Action',
            render: (row) => (
              <button className="table-button" type="button" onClick={() => actions.verifyPassport(row.id, row.status === 'Verified' ? 'Needs review' : 'Verified')}>
                {row.status === 'Verified' ? 'Reopen' : 'Verify'}
              </button>
            )
          }
        ]}
        rows={data.passports}
      />
    </Card>
  );
}

export default Passports;
