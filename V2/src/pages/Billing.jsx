import Badge from '../components/Badge.jsx';
import Card from '../components/Card.jsx';
import DataTable from '../components/DataTable.jsx';
import { downloadCsv } from '../utils/export.js';
import { formatCurrency } from '../utils/format.js';

function Billing({ data, actions }) {
  const invoiceExportColumns = [
    { label: 'Invoice', value: (row) => row.id },
    { label: 'Facility', value: (row) => row.facilityName },
    { label: 'Period', value: (row) => row.period },
    { label: 'Amount', value: (row) => row.amount },
    { label: 'Due date', value: (row) => row.dueDate },
    { label: 'Status', value: (row) => row.status }
  ];

  return (
    <Card>
      <div className="section-head">
        <div>
          <p className="eyebrow">Client billing</p>
          <h2>Invoices and payment status</h2>
        </div>
        <button className="ghost-button" type="button" onClick={() => downloadCsv('wasteos-invoices.csv', data.invoices, invoiceExportColumns)}>Export invoices</button>
      </div>
      <DataTable
        columns={[
          { key: 'id', label: 'Invoice' },
          { key: 'facilityName', label: 'Facility' },
          { key: 'period', label: 'Period' },
          { key: 'amount', label: 'Amount', render: (row) => formatCurrency(row.amount) },
          { key: 'dueDate', label: 'Due date' },
          { key: 'status', label: 'Status', render: (row) => <Badge>{row.status}</Badge> },
          {
            key: 'action',
            label: 'Action',
            render: (row) => (
              <button className="table-button" type="button" onClick={() => actions.updateInvoiceStatus(row.id, row.status === 'Paid' ? 'Due' : 'Paid')}>
                Mark {row.status === 'Paid' ? 'due' : 'paid'}
              </button>
            )
          }
        ]}
        rows={data.invoices}
      />
    </Card>
  );
}

export default Billing;
