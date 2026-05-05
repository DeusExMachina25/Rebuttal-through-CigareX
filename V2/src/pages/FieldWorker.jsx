import { Smartphone } from 'lucide-react';
import { useState } from 'react';
import Badge from '../components/Badge.jsx';
import Card from '../components/Card.jsx';
import DataTable from '../components/DataTable.jsx';
import { formatKg } from '../utils/format.js';

function FieldWorker({ data, actions }) {
  const assignedPickups = data.pickups.filter((pickup) => pickup.fieldWorker);
  const [draft, setDraft] = useState({
    pickupId: assignedPickups[0]?.id ?? '',
    qrScan: 'Verified facility QR',
    material: 'Mixed dry recyclables',
    weightKg: '',
    photoCount: 2,
    signature: 'Signed by facility desk',
    notes: ''
  });
  const selectedPickup = data.pickups.find((pickup) => pickup.id === draft.pickupId);

  function handleSubmit(event) {
    event.preventDefault();
    if (!draft.pickupId || !draft.weightKg) return;
    actions.completeFieldPickup(draft);
    setDraft({ ...draft, weightKg: '', notes: '' });
  }

  return (
    <div className="page-grid">
      <Card>
        <div className="section-head">
          <div>
            <p className="eyebrow">Mobile-first capture</p>
            <h2><Smartphone size={20} /> Field worker flow</h2>
          </div>
        </div>
        <form className="compact-form" onSubmit={handleSubmit}>
          <label>
            Assigned pickup
            <select value={draft.pickupId} onChange={(event) => setDraft({ ...draft, pickupId: event.target.value })}>
              {assignedPickups.map((pickup) => (
                <option key={pickup.id} value={pickup.id}>{pickup.facilityName} - {pickup.scheduledWindow}</option>
              ))}
            </select>
          </label>
          <label>
            QR scan
            <input value={draft.qrScan} onChange={(event) => setDraft({ ...draft, qrScan: event.target.value })} />
          </label>
          <label>
            Material
            <input value={draft.material} onChange={(event) => setDraft({ ...draft, material: event.target.value })} />
          </label>
          <label>
            Weight in kg
            <input type="number" min="0" value={draft.weightKg} onChange={(event) => setDraft({ ...draft, weightKg: event.target.value })} />
          </label>
          <label>
            Photo count
            <input type="number" min="0" value={draft.photoCount} onChange={(event) => setDraft({ ...draft, photoCount: event.target.value })} />
          </label>
          <label>
            Signature
            <input value={draft.signature} onChange={(event) => setDraft({ ...draft, signature: event.target.value })} />
          </label>
          <label>
            Notes
            <textarea rows="2" value={draft.notes} onChange={(event) => setDraft({ ...draft, notes: event.target.value })} />
          </label>
          <button className="primary-button" type="submit">Complete pickup and create batch</button>
        </form>
      </Card>

      <Card className="span-2">
        <div className="section-head">
          <div>
            <p className="eyebrow">Route context</p>
            <h2>{selectedPickup?.facilityName ?? 'Assigned pickups'}</h2>
          </div>
          {selectedPickup && <Badge>{selectedPickup.status}</Badge>}
        </div>
        <DataTable
          columns={[
            { key: 'id', label: 'Pickup' },
            { key: 'facilityName', label: 'Facility' },
            { key: 'fieldWorker', label: 'Worker' },
            { key: 'assignedVehicle', label: 'Vehicle' },
            { key: 'actualKg', label: 'Actual', render: (row) => formatKg(row.actualKg) },
            { key: 'proofStatus', label: 'Proof' }
          ]}
          rows={assignedPickups}
        />
      </Card>

      <Card className="span-2">
        <div className="section-head">
          <div>
            <p className="eyebrow">Generated batches</p>
            <h2>Waste batches</h2>
          </div>
        </div>
        <DataTable
          columns={[
            { key: 'id', label: 'Batch' },
            { key: 'facilityName', label: 'Facility' },
            { key: 'material', label: 'Material' },
            { key: 'weightKg', label: 'Weight', render: (row) => formatKg(row.weightKg) },
            { key: 'status', label: 'Status', render: (row) => <Badge>{row.status}</Badge> }
          ]}
          rows={data.wasteBatches}
        />
      </Card>
    </div>
  );
}

export default FieldWorker;
