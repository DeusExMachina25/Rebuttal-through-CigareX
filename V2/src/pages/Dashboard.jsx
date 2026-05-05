import { AlertTriangle, ClipboardCheck, FileCheck2, IndianRupee, Leaf, ShieldCheck, Truck, Users } from 'lucide-react';
import Badge from '../components/Badge.jsx';
import Card from '../components/Card.jsx';
import DataTable from '../components/DataTable.jsx';
import StatCard from '../components/StatCard.jsx';
import { downloadCsv } from '../utils/export.js';
import { formatCurrency, formatKg } from '../utils/format.js';

function Dashboard({ data, viewMode }) {
  const monthlyWaste = data.facilities.reduce((sum, facility) => sum + facility.monthlyWasteKg, 0);
  const co2eAvoided = data.facilities.reduce((sum, facility) => sum + facility.co2eAvoidedKg, 0);
  const recurringRevenue = data.facilities.reduce((sum, facility) => sum + facility.monthlyRecurringRevenue, 0);
  const verifiedPickups = data.pickups.filter((pickup) => pickup.status === 'Verified').length;
  const reportExports = data.reports.filter((report) => report.status === 'Ready to export').length;
  const verifiedClients = data.facilities.filter((facility) => facility.status === 'Active').length;
  const assignedPickups = data.pickups.filter((pickup) => pickup.fieldWorker && pickup.status !== 'Verified').length;
  const proofQueue = data.pickups.filter((pickup) => pickup.status === 'Proof uploaded').length;
  const avgDiversion = Math.round(
    data.facilities.reduce((sum, facility) => sum + facility.diversionRate, 0) / data.facilities.length
  );
  const openCases = data.supportCases.filter((item) => item.status === 'Open').length;
  const routeExportColumns = [
    { label: 'Pickup ID', value: (row) => row.id },
    { label: 'Facility', value: (row) => row.facilityName },
    { label: 'Window', value: (row) => row.scheduledWindow },
    { label: 'Stream', value: (row) => row.stream },
    { label: 'Route', value: (row) => row.routeOwner },
    { label: 'Vehicle', value: (row) => row.assignedVehicle },
    { label: 'Status', value: (row) => row.status }
  ];

  return (
    <div className="page-grid">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Hyderabad commercial waste logistics</p>
          <h1>
            {viewMode === 'ops'
              ? 'Operations verification console'
              : viewMode === 'field'
                ? 'Field collection workspace'
                : 'Facility waste performance portal'}
          </h1>
          <p>
            A single workspace for pickups, proof, digital waste passports, invoices, BRSR evidence,
            carbon estimates, and issue escalation.
          </p>
        </div>
        <div className="hero-proof">
          <ShieldCheck size={22} />
          <strong>{avgDiversion}% diversion</strong>
          <span>Current verified client average</span>
        </div>
      </section>

      <div className="stats-grid">
        {viewMode === 'ops' ? (
          <>
            <StatCard label="Monthly revenue" value={formatCurrency(recurringRevenue)} helper="Active service contracts" icon={IndianRupee} />
            <StatCard label="Proof queue" value={proofQueue} helper="Collections awaiting review" icon={ClipboardCheck} />
            <StatCard label="Report exports" value={reportExports} helper="Ready BRSR/ESG packs" icon={FileCheck2} />
            <StatCard label="Verified clients" value={`${verifiedClients}/${data.facilities.length}`} helper="Active commercial facilities" icon={Users} />
          </>
        ) : viewMode === 'field' ? (
          <>
            <StatCard label="Assigned pickups" value={assignedPickups} helper="Open route work" icon={Truck} />
            <StatCard label="Proof queue" value={proofQueue} helper="Uploaded from field app" icon={ClipboardCheck} />
            <StatCard label="Waste tracked" value={formatKg(monthlyWaste)} helper="Monthly facility baseline" icon={Leaf} />
            <StatCard label="Open issues" value={openCases} helper="Needs WasteOS attention" icon={AlertTriangle} />
          </>
        ) : (
          <>
            <StatCard label="Monthly waste tracked" value={formatKg(monthlyWaste)} helper="Across active facilities" icon={Truck} />
            <StatCard label="CO2e avoided" value={formatKg(co2eAvoided)} helper="Estimate awaiting recycler verification" icon={Leaf} />
            <StatCard label="Verified pickups" value={`${verifiedPickups}/${data.pickups.length}`} helper="Collection proof accepted" icon={ClipboardCheck} />
            <StatCard label="Open issues" value={openCases} helper="Needs WasteOS attention" icon={AlertTriangle} />
          </>
        )}
      </div>

      <Card className="span-2">
        <div className="section-head">
          <div>
            <p className="eyebrow">Route board</p>
            <h2>Pickup control board</h2>
          </div>
          <button className="ghost-button" type="button" onClick={() => downloadCsv('wasteos-route-sheet.csv', data.pickups, routeExportColumns)}>Export route sheet</button>
        </div>
        <DataTable
          columns={[
            { key: 'facilityName', label: 'Facility' },
            { key: 'scheduledWindow', label: 'Window' },
            { key: 'stream', label: 'Stream' },
            { key: 'expectedKg', label: 'Expected', render: (row) => formatKg(row.expectedKg) },
            { key: 'status', label: 'Status', render: (row) => <Badge>{row.status}</Badge> }
          ]}
          rows={data.pickups}
        />
      </Card>

      <Card>
        <div className="section-head">
          <div>
            <p className="eyebrow">Evidence</p>
            <h2>Report readiness</h2>
          </div>
        </div>
        <div className="stack-list">
          {data.reports.map((report) => (
            <article key={report.id} className="list-item">
              <div>
                <strong>{report.framework}</strong>
                <span>{report.facilityName}</span>
              </div>
              <Badge>{report.status}</Badge>
            </article>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default Dashboard;
