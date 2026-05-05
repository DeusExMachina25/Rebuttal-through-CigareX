import { CheckCircle2, Plus } from 'lucide-react';
import { useState } from 'react';
import Badge from '../components/Badge.jsx';
import Card from '../components/Card.jsx';
import DataTable from '../components/DataTable.jsx';
import { formatKg, formatPercent } from '../utils/format.js';

function Onboarding({ data, actions }) {
  const [selectedFacilityId, setSelectedFacilityId] = useState(data.facilities[0]?.id);
  const [form, setForm] = useState({
    name: '',
    area: '',
    type: 'Commercial Office',
    contactName: '',
    billingContact: '',
    plan: 'Starter',
    serviceCadence: 'Three pickups per week, 9:00 AM - 11:00 AM',
    streams: 'Dry recyclables, PET, cardboard'
  });
  const selectedFacility = data.facilities.find((facility) => facility.id === selectedFacilityId) ?? data.facilities[0];
  const facilityPickups = data.pickups.filter((pickup) => pickup.facilityId === selectedFacility?.id);
  const facilityInvoices = data.invoices.filter((invoice) => invoice.facilityId === selectedFacility?.id);
  const facilityReports = data.reports.filter((report) => report.facilityId === selectedFacility?.id);
  const facilityPassports = data.passports.filter((passport) => passport.facilityId === selectedFacility?.id);
  const facilityCases = data.supportCases.filter((item) => item.title.includes(selectedFacility?.name.split(' ')[0] ?? ''));

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.name || !form.area) return;
    actions.createFacility(form);
    setForm({
      name: '',
      area: '',
      type: 'Commercial Office',
      contactName: '',
      billingContact: '',
      plan: 'Starter',
      serviceCadence: 'Three pickups per week, 9:00 AM - 11:00 AM',
      streams: 'Dry recyclables, PET, cardboard'
    });
  }

  return (
    <div className="page-grid">
      <Card className="span-2">
        <div className="section-head">
          <div>
            <p className="eyebrow">Client setup</p>
            <h2>Onboard a Hyderabad facility</h2>
          </div>
          <Badge>Draft</Badge>
        </div>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Facility name
            <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="e.g. Madhapur commercial tower" />
          </label>
          <label>
            Area
            <input value={form.area} onChange={(event) => setForm({ ...form, area: event.target.value })} placeholder="HITEC City, Gachibowli, Jubilee Hills..." />
          </label>
          <label>
            Facility type
            <select value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })}>
              <option>Commercial Office</option>
              <option>IT Park</option>
              <option>Retail Complex</option>
              <option>Residential Complex</option>
              <option>Hospital</option>
            </select>
          </label>
          <label>
            Primary contact
            <input value={form.contactName} onChange={(event) => setForm({ ...form, contactName: event.target.value })} placeholder="Name or role" />
          </label>
          <label>
            Plan
            <select value={form.plan} onChange={(event) => setForm({ ...form, plan: event.target.value })}>
              <option>Starter</option>
              <option>Pro</option>
              <option>Enterprise</option>
            </select>
          </label>
          <label>
            Billing contact
            <input value={form.billingContact} onChange={(event) => setForm({ ...form, billingContact: event.target.value })} placeholder="finance@client.co" />
          </label>
          <label className="full">
            Service cadence
            <input value={form.serviceCadence} onChange={(event) => setForm({ ...form, serviceCadence: event.target.value })} />
          </label>
          <label className="full">
            Waste streams
            <textarea value={form.streams} onChange={(event) => setForm({ ...form, streams: event.target.value })} rows="3" />
          </label>
          <button className="primary-button" type="submit">
            <Plus size={16} /> Save onboarding draft
          </button>
        </form>
      </Card>

      <Card>
        <p className="eyebrow">Next steps</p>
        <h2>Ops checklist</h2>
        <div className="checklist">
          {['Facility details', 'Waste profile', 'Pickup cadence', 'Billing plan', 'Report permissions'].map((item) => (
            <span key={item}><CheckCircle2 size={16} /> {item}</span>
          ))}
        </div>
      </Card>

      <Card className="span-2">
        <div className="section-head">
          <div>
            <p className="eyebrow">Portfolio</p>
            <h2>Current facilities</h2>
          </div>
        </div>
        <DataTable
          columns={[
            { key: 'name', label: 'Facility' },
            { key: 'area', label: 'Area' },
            { key: 'plan', label: 'Plan' },
            { key: 'monthlyWasteKg', label: 'Monthly waste', render: (row) => formatKg(row.monthlyWasteKg) },
            { key: 'diversionRate', label: 'Diversion', render: (row) => formatPercent(row.diversionRate) },
            { key: 'status', label: 'Status', render: (row) => <Badge>{row.status}</Badge> },
            {
              key: 'detail',
              label: 'Detail',
              render: (row) => (
                <button className="table-button" type="button" onClick={() => setSelectedFacilityId(row.id)}>
                  Open
                </button>
              )
            }
          ]}
          rows={data.facilities}
        />
      </Card>

      {selectedFacility && (
        <Card>
          <div className="section-head">
            <div>
              <p className="eyebrow">Facility detail</p>
              <h2>{selectedFacility.name}</h2>
            </div>
            <Badge>{selectedFacility.status}</Badge>
          </div>
          <div className="detail-list">
            <span><strong>Area</strong>{selectedFacility.area}</span>
            <span><strong>Plan</strong>{selectedFacility.plan}</span>
            <span><strong>Service cadence</strong>{selectedFacility.serviceCadence}</span>
            <span><strong>Billing contact</strong>{selectedFacility.billingContact}</span>
            <span><strong>Report recipients</strong>{selectedFacility.reportRecipients.join(', ')}</span>
          </div>
          <div className="mini-metrics">
            <span><strong>{facilityPickups.length}</strong> pickups</span>
            <span><strong>{facilityPassports.length}</strong> passports</span>
            <span><strong>{facilityInvoices.length}</strong> invoices</span>
            <span><strong>{facilityReports.length}</strong> reports</span>
            <span><strong>{facilityCases.length}</strong> open-linked cases</span>
          </div>
        </Card>
      )}
    </div>
  );
}

export default Onboarding;
