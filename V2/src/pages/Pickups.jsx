import { Plus } from 'lucide-react';
import { useState } from 'react';
import Badge from '../components/Badge.jsx';
import Card from '../components/Card.jsx';
import DataTable from '../components/DataTable.jsx';
import { formatKg } from '../utils/format.js';

function Pickups({ data, actions, viewMode }) {
  const [selectedPickupId, setSelectedPickupId] = useState(data.pickups[0]?.id);
  const [scheduleDraft, setScheduleDraft] = useState({
    facilityId: data.facilities[0]?.id ?? '',
    date: '2026-05-06',
    windowStart: '9:00 AM',
    windowEnd: '10:30 AM',
    stream: 'Dry recyclables',
    expectedKg: 180,
    routeOwner: 'Route A',
    assignedVehicle: 'TS09 WT 2145',
    fieldWorker: 'Field worker A'
  });
  const [proofDraft, setProofDraft] = useState({
    qrScan: '',
    actualKg: '',
    photoCount: 1,
    signature: '',
    notes: ''
  });
  const selectedPickup = data.pickups.find((pickup) => pickup.id === selectedPickupId) ?? data.pickups[0];
  const canReview = viewMode === 'ops';
  const canUpload = viewMode !== 'client';

  function handleScheduleSubmit(event) {
    event.preventDefault();
    if (!scheduleDraft.facilityId || !scheduleDraft.stream) return;
    actions.createPickup(scheduleDraft);
  }

  function handleProofUpload(event) {
    event.preventDefault();
    actions.uploadPickupProof(selectedPickup.id, proofDraft);
    setProofDraft({
      qrScan: '',
      actualKg: '',
      photoCount: 1,
      signature: '',
      notes: ''
    });
  }

  return (
    <div className="page-grid">
      <Card className="span-2">
        <div className="section-head">
          <div>
            <p className="eyebrow">Collections</p>
            <h2>Schedule and verification queue</h2>
          </div>
          <button className="primary-button" type="submit" form="schedule-pickup-form"><Plus size={16} /> Schedule pickup</button>
        </div>
        <form id="schedule-pickup-form" className="form-grid support-form" onSubmit={handleScheduleSubmit}>
          <label>
            Facility
            <select value={scheduleDraft.facilityId} onChange={(event) => setScheduleDraft({ ...scheduleDraft, facilityId: event.target.value })}>
              {data.facilities.map((facility) => (
                <option key={facility.id} value={facility.id}>{facility.name}</option>
              ))}
            </select>
          </label>
          <label>
            Date
            <input type="date" value={scheduleDraft.date} onChange={(event) => setScheduleDraft({ ...scheduleDraft, date: event.target.value })} />
          </label>
          <label>
            Window start
            <input value={scheduleDraft.windowStart} onChange={(event) => setScheduleDraft({ ...scheduleDraft, windowStart: event.target.value })} />
          </label>
          <label>
            Window end
            <input value={scheduleDraft.windowEnd} onChange={(event) => setScheduleDraft({ ...scheduleDraft, windowEnd: event.target.value })} />
          </label>
          <label>
            Waste stream
            <input value={scheduleDraft.stream} onChange={(event) => setScheduleDraft({ ...scheduleDraft, stream: event.target.value })} />
          </label>
          <label>
            Expected kg
            <input type="number" min="0" value={scheduleDraft.expectedKg} onChange={(event) => setScheduleDraft({ ...scheduleDraft, expectedKg: event.target.value })} />
          </label>
          <label>
            Route
            <input value={scheduleDraft.routeOwner} onChange={(event) => setScheduleDraft({ ...scheduleDraft, routeOwner: event.target.value })} />
          </label>
          <label>
            Vehicle
            <input value={scheduleDraft.assignedVehicle} onChange={(event) => setScheduleDraft({ ...scheduleDraft, assignedVehicle: event.target.value })} />
          </label>
          <label className="full">
            Field worker
            <input value={scheduleDraft.fieldWorker} onChange={(event) => setScheduleDraft({ ...scheduleDraft, fieldWorker: event.target.value })} />
          </label>
        </form>
        <DataTable
          columns={[
            { key: 'id', label: 'Pickup ID' },
            { key: 'facilityName', label: 'Facility' },
            { key: 'routeOwner', label: 'Owner' },
            { key: 'actualKg', label: 'Actual', render: (row) => formatKg(row.actualKg) },
            { key: 'proofStatus', label: 'Proof' },
            { key: 'status', label: 'Status', render: (row) => <Badge>{row.status}</Badge> },
            {
              key: 'detail',
              label: 'Detail',
              render: (row) => (
                <button className="table-button" type="button" onClick={() => setSelectedPickupId(row.id)}>
                  Open
                </button>
              )
            }
          ]}
          rows={data.pickups}
        />
      </Card>

      {selectedPickup && (
        <Card>
          <div className="section-head">
            <div>
              <p className="eyebrow">Pickup detail</p>
              <h2>{selectedPickup.id}</h2>
            </div>
            <Badge>{selectedPickup.status}</Badge>
          </div>
          <div className="detail-list">
            <span><strong>Facility</strong>{selectedPickup.facilityName}</span>
            <span><strong>Window</strong>{selectedPickup.scheduledWindow}</span>
            <span><strong>Assigned route</strong>{selectedPickup.routeOwner}</span>
            <span><strong>Vehicle</strong>{selectedPickup.assignedVehicle}</span>
            <span><strong>Field worker</strong>{selectedPickup.fieldWorker}</span>
            <span><strong>Expected / actual</strong>{formatKg(selectedPickup.expectedKg)} / {formatKg(selectedPickup.actualKg)}</span>
            <span><strong>Variance notes</strong>{selectedPickup.varianceNotes}</span>
          </div>

          <div className="proof-grid">
            <span><strong>QR</strong>{selectedPickup.proof.qrScan}</span>
            <span><strong>Photos</strong>{selectedPickup.proof.photos}</span>
            <span><strong>Weight slip</strong>{selectedPickup.proof.weightSlip}</span>
            <span><strong>Signature</strong>{selectedPickup.proof.signature}</span>
          </div>

          <div className="timeline">
            {selectedPickup.timeline.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          {canUpload && (
            <form className="compact-form proof-upload" onSubmit={handleProofUpload}>
              <label>
                QR scan result
                <input value={proofDraft.qrScan} onChange={(event) => setProofDraft({ ...proofDraft, qrScan: event.target.value })} placeholder="Verified FCL-HYD-..." />
              </label>
              <label>
                Actual weight
                <input type="number" min="0" value={proofDraft.actualKg} onChange={(event) => setProofDraft({ ...proofDraft, actualKg: event.target.value })} placeholder="kg" />
              </label>
              <label>
                Photo count
                <input type="number" min="0" value={proofDraft.photoCount} onChange={(event) => setProofDraft({ ...proofDraft, photoCount: event.target.value })} />
              </label>
              <label>
                Signature
                <input value={proofDraft.signature} onChange={(event) => setProofDraft({ ...proofDraft, signature: event.target.value })} placeholder="Signed by..." />
              </label>
              <label>
                Variance notes
                <textarea value={proofDraft.notes} onChange={(event) => setProofDraft({ ...proofDraft, notes: event.target.value })} rows="2" />
              </label>
              <button className="primary-button" type="submit">Upload proof</button>
            </form>
          )}

          {canReview && (
            <div className="review-actions">
              <button type="button" disabled={!selectedPickup.actualKg} onClick={() => actions.reviewPickup(selectedPickup.id, 'Accepted')}>Accept proof</button>
              <button type="button" onClick={() => actions.reviewPickup(selectedPickup.id, 'Needs clarification')}>Request clarification</button>
              <button type="button" onClick={() => actions.reviewPickup(selectedPickup.id, 'Rejected')}>Reject proof</button>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}

export default Pickups;
