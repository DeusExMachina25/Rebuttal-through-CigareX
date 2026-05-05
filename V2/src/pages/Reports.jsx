import { FileCheck2 } from 'lucide-react';
import { useState } from 'react';
import Badge from '../components/Badge.jsx';
import Card from '../components/Card.jsx';
import DataTable from '../components/DataTable.jsx';
import { estimateAvoidedCarbonTonnes, wasteFactors } from '../utils/carbon.js';
import { downloadCsv } from '../utils/export.js';
import { formatPercent } from '../utils/format.js';

function Reports({ data, actions }) {
  const [wasteType, setWasteType] = useState('plastic');
  const [weight, setWeight] = useState(1000);
  const [builder, setBuilder] = useState({
    facilityId: data.facilities[0]?.id ?? '',
    framework: 'BRSR Principle 6',
    startDate: '2026-04-01',
    endDate: '2026-04-30',
    includeEvidence: true,
    exportFormat: 'PDF'
  });
  const carbon = estimateAvoidedCarbonTonnes(wasteType, weight);
  const selectedFacility = data.facilities.find((facility) => facility.id === builder.facilityId);
  const reportExportColumns = [
    { label: 'Report', value: (row) => row.id },
    { label: 'Facility', value: (row) => row.facilityName },
    { label: 'Framework', value: (row) => row.framework },
    { label: 'Period', value: (row) => row.period },
    { label: 'Diversion rate', value: (row) => row.diversionRate },
    { label: 'Evidence', value: (row) => row.evidenceSummary },
    { label: 'Status', value: (row) => row.status }
  ];

  function handleReportBuild(event) {
    event.preventDefault();
    actions.createReport({
      ...builder,
      facilityName: selectedFacility?.name,
      diversionRate: selectedFacility?.diversionRate ?? 0
    });
  }

  return (
    <div className="page-grid">
      <Card className="span-2">
        <div className="section-head">
          <div>
            <p className="eyebrow">BRSR and ESG evidence</p>
            <h2>Reporting dashboard</h2>
          </div>
          <button className="primary-button" type="button" onClick={() => downloadCsv('wasteos-reports.csv', data.reports, reportExportColumns)}><FileCheck2 size={16} /> Generate export</button>
        </div>
        <DataTable
          columns={[
            { key: 'id', label: 'Report' },
            { key: 'facilityName', label: 'Facility' },
            { key: 'period', label: 'Period' },
            { key: 'diversionRate', label: 'Diversion', render: (row) => formatPercent(row.diversionRate) },
            { key: 'evidenceSummary', label: 'Evidence' },
            { key: 'status', label: 'Status', render: (row) => <Badge>{row.status}</Badge> }
          ]}
          rows={data.reports}
        />
      </Card>

      <Card>
        <p className="eyebrow">Report builder</p>
        <h2>Guided export</h2>
        <form className="compact-form" onSubmit={handleReportBuild}>
          <label>
            Facility
            <select value={builder.facilityId} onChange={(event) => setBuilder({ ...builder, facilityId: event.target.value })}>
              {data.facilities.map((facility) => (
                <option key={facility.id} value={facility.id}>{facility.name}</option>
              ))}
              <option value="">All Hyderabad clients</option>
            </select>
          </label>
          <label>
            Framework
            <select value={builder.framework} onChange={(event) => setBuilder({ ...builder, framework: event.target.value })}>
              <option>BRSR Principle 6</option>
              <option>ESG waste evidence pack</option>
              <option>Carbon estimate</option>
              <option>Client monthly operations report</option>
            </select>
          </label>
          <label>
            Start date
            <input type="date" value={builder.startDate} onChange={(event) => setBuilder({ ...builder, startDate: event.target.value })} />
          </label>
          <label>
            End date
            <input type="date" value={builder.endDate} onChange={(event) => setBuilder({ ...builder, endDate: event.target.value })} />
          </label>
          <label>
            Export format
            <select value={builder.exportFormat} onChange={(event) => setBuilder({ ...builder, exportFormat: event.target.value })}>
              <option>PDF</option>
              <option>CSV</option>
            </select>
          </label>
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={builder.includeEvidence}
              onChange={(event) => setBuilder({ ...builder, includeEvidence: event.target.checked })}
            />
            Include pickup proof, passports, and invoice evidence
          </label>
          <button className="primary-button" type="submit"><FileCheck2 size={16} /> Create report draft</button>
        </form>
      </Card>

      <Card>
        <p className="eyebrow">Carbon estimate</p>
        <h2>Waste diversion calculator</h2>
        <form className="compact-form" onSubmit={(event) => event.preventDefault()}>
          <label>
            Waste stream
            <select value={wasteType} onChange={(event) => setWasteType(event.target.value)}>
              {Object.entries(wasteFactors).map(([key, value]) => (
                <option key={key} value={key}>{value.label}</option>
              ))}
            </select>
          </label>
          <label>
            Diverted weight in kg
            <input type="number" min="0" value={weight} onChange={(event) => setWeight(event.target.value)} />
          </label>
        </form>
        <div className="result-box">
          <span>Estimated avoided emissions</span>
          <strong>{carbon.toFixed(2)} tCO2e</strong>
          <p>Use this as a working estimate until recycler certificates and methodology checks are verified.</p>
        </div>
      </Card>
    </div>
  );
}

export default Reports;
