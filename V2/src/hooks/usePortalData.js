import { useEffect, useState } from 'react';
import { portalService } from '../services/portalService.js';
import { estimateAvoidedCarbonTonnes } from '../utils/carbon.js';

function createId(prefix, collectionOrCount) {
  const count = Array.isArray(collectionOrCount) ? collectionOrCount.length : collectionOrCount;
  return `${prefix}-${String(count + 1).padStart(4, '0')}`;
}

function nowLabel() {
  return new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short'
  });
}

function createAudit(current, actor, action, entity, entityId, summary) {
  return {
    id: createId('AUD', current.auditEvents.length),
    actor,
    action,
    entity,
    entityId,
    timestamp: nowLabel(),
    summary
  };
}

function createNotification(current, audience, type, title, body, relatedId) {
  return {
    id: createId('NOT', current.notifications.length),
    audience,
    type,
    title,
    body,
    status: 'Unread',
    relatedId,
    createdAt: nowLabel()
  };
}

function inferWasteType(material) {
  const value = material.toLowerCase();
  if (value.includes('e-waste') || value.includes('ewaste')) return 'ewaste';
  if (value.includes('pet') || value.includes('plastic')) return 'plastic';
  if (value.includes('paper') || value.includes('cardboard')) return 'paper';
  if (value.includes('organic') || value.includes('wet')) return 'organic';
  if (value.includes('cigarette')) return 'cigarette';
  return 'plastic';
}

function priceForPlan(plan) {
  if (plan === 'Enterprise') return 38900;
  if (plan === 'Pro') return 12999;
  return 4999;
}

function buildPassportRecords(current, pickup) {
  const existingBatch = current.wasteBatches.find((batch) => batch.pickupId === pickup.id);
  const weightKg = Number(pickup.actualKg || 0);
  const material = pickup.stream || 'Mixed dry recyclables';
  const batch = existingBatch
    ? { ...existingBatch, material, weightKg, status: 'Passport issued' }
    : {
        id: createId('WB', current.wasteBatches),
        pickupId: pickup.id,
        facilityId: pickup.facilityId,
        material,
        weightKg,
        status: 'Passport issued'
      };
  const passportExists = current.passports.some((passport) => passport.batchId === batch.id);
  const carbonKg = Math.round(estimateAvoidedCarbonTonnes(inferWasteType(material), weightKg) * 1000);

  return {
    batch,
    passport: passportExists
      ? null
      : {
          id: createId('DPP-HYD', current.passports),
          batchId: batch.id,
          facilityId: pickup.facilityId,
          material,
          weightKg,
          recycler: 'Pending recycler assignment',
          chainOfCustody: 'Collected -> Weighed -> Verified -> Awaiting recycler intake',
          status: 'Verified',
          carbonKg
        }
  };
}

export function usePortalData() {
  const [snapshot, setSnapshot] = useState(() => portalService.getPortalSnapshot());

  useEffect(() => {
    portalService.savePortalSnapshot(snapshot);
  }, [snapshot]);

  function commitSnapshot(updater) {
    setSnapshot((current) => portalService.hydrateSnapshot(updater(current)));
  }

  function createFacility(draft) {
    commitSnapshot((current) => {
      const facility = {
        id: createId('FCL-HYD', current.facilities),
        name: draft.name,
        type: draft.type,
        area: draft.area,
        contactName: draft.contactName || 'Facility Manager',
        contactRole: 'Building operations',
        plan: draft.plan || 'Starter',
        status: 'Onboarding',
        serviceCadence: draft.serviceCadence || 'Pickup cadence pending',
        billingContact: draft.billingContact || 'Not assigned',
        reportRecipients: ['Facility manager'],
        wasteStreams: draft.streams,
        monthlyRecurringRevenue: priceForPlan(draft.plan || 'Starter'),
        diversionRate: 0,
        monthlyWasteKg: 0,
        co2eAvoidedKg: 0
      };

      return {
        ...current,
        facilities: [facility, ...current.facilities],
        auditEvents: [
          createAudit(current, 'Ops admin', 'Created facility', 'Facility', facility.id, `${facility.name} onboarding draft created.`),
          ...current.auditEvents
        ],
        notifications: [
          createNotification(current, 'Internal', 'Facility onboarding', `${facility.name} onboarding started`, 'Ops checklist is ready for service setup.', facility.id),
          ...current.notifications
        ]
      };
    });
  }

  function createPickup(draft) {
    commitSnapshot((current) => {
      const facility = current.facilities.find((item) => item.id === draft.facilityId);
      const scheduledWindow = `${draft.date || 'Unscheduled'}, ${draft.windowStart || '9:00 AM'} - ${draft.windowEnd || '10:30 AM'}`;
      const pickup = {
        id: createId('PKP', current.pickups),
        facilityId: draft.facilityId,
        scheduledWindow,
        stream: draft.stream,
        status: 'Scheduled',
        expectedKg: Number(draft.expectedKg || 0),
        actualKg: null,
        proofStatus: 'Pending',
        routeOwner: draft.routeOwner || 'Unassigned route',
        assignedVehicle: draft.assignedVehicle || 'Vehicle pending',
        fieldWorker: draft.fieldWorker || 'Field worker pending',
        verificationDecision: 'Awaiting collection',
        varianceNotes: 'No variance yet.',
        timeline: ['Scheduled by ops desk'],
        proof: {
          qrScan: 'Pending',
          photos: 0,
          weightSlip: 'Pending',
          signature: 'Pending'
        }
      };

      return {
        ...current,
        pickups: [pickup, ...current.pickups],
        auditEvents: [
          createAudit(current, 'Ops admin', 'Scheduled pickup', 'Pickup', pickup.id, `${facility?.name ?? pickup.facilityId} scheduled for ${scheduledWindow}.`),
          ...current.auditEvents
        ],
        notifications: [
          createNotification(current, 'Client', 'Pickup scheduled', `${facility?.name ?? 'Facility'} pickup scheduled`, `${pickup.stream}, expected ${pickup.expectedKg} kg.`, pickup.id),
          ...current.notifications
        ]
      };
    });
  }

  function createSupportCase(draft) {
    commitSnapshot((current) => {
      const supportCase = {
        id: createId('CASE', current.supportCases),
        title: draft.title,
        owner: 'Client success',
        status: 'Open',
        priority: draft.priority
      };

      return {
        ...current,
        supportCases: [supportCase, ...current.supportCases],
        auditEvents: [
          createAudit(current, 'Client manager', 'Opened support case', 'SupportCase', supportCase.id, supportCase.title),
          ...current.auditEvents
        ],
        notifications: [
          createNotification(current, 'Internal', 'Support case', supportCase.title, 'A new client issue needs triage.', supportCase.id),
          ...current.notifications
        ]
      };
    });
  }

  function reviewPickup(pickupId, decision) {
    commitSnapshot((current) => {
      const pickup = current.pickups.find((item) => item.id === pickupId);
      const notificationTitle = decision === 'Accepted' ? 'Proof ready for client review' : `Pickup proof ${decision.toLowerCase()}`;
      const acceptedPickup = decision === 'Accepted' && pickup
        ? {
            ...pickup,
            status: 'Verified',
            verificationDecision: 'Accepted',
            proofStatus: 'Proof accepted',
            timeline: [...pickup.timeline, 'Verification decision: Accepted']
          }
        : null;
      const passportRecords = decision === 'Accepted' && acceptedPickup?.actualKg
        ? buildPassportRecords(current, acceptedPickup)
        : null;
      const wasteBatches = passportRecords
        ? [
            passportRecords.batch,
            ...current.wasteBatches.filter((batch) => batch.id !== passportRecords.batch.id)
          ]
        : current.wasteBatches;
      const passports = passportRecords?.passport
        ? [passportRecords.passport, ...current.passports]
        : current.passports;

      return {
        ...current,
        pickups: current.pickups.map((pickupItem) => {
          if (pickupItem.id !== pickupId) return pickupItem;
          if (acceptedPickup) return acceptedPickup;

          const status = decision === 'Rejected' ? 'Issue raised' : 'Needs clarification';

          return {
            ...pickupItem,
            status,
            verificationDecision: decision,
            proofStatus: decision === 'Accepted' ? 'Proof accepted' : decision,
            timeline: [...pickupItem.timeline, `Verification decision: ${decision}`]
          };
        }),
        wasteBatches,
        passports,
        auditEvents: [
          createAudit(
            current,
            'Verification analyst',
            'Reviewed pickup proof',
            'Pickup',
            pickupId,
            passportRecords?.passport ? `Decision: ${decision}. Digital passport ${passportRecords.passport.id} issued.` : `Decision: ${decision}`
          ),
          ...current.auditEvents
        ],
        notifications: [
          createNotification(current, decision === 'Accepted' ? 'Client' : 'Internal', 'Proof review', notificationTitle, pickup?.facilityName ?? pickupId, pickupId),
          ...current.notifications
        ]
      };
    });
  }

  function uploadPickupProof(pickupId, proofDraft) {
    commitSnapshot((current) => {
      const pickup = current.pickups.find((item) => item.id === pickupId);
      const proofFile = {
        id: createId('PRF', current.proofFiles),
        pickupId,
        type: 'Proof package',
        label: `${proofDraft.photoCount || 0} photos, QR, weight and signature`,
        status: 'Awaiting verification'
      };

      return {
        ...current,
        pickups: current.pickups.map((pickup) => {
        if (pickup.id !== pickupId) return pickup;

        const actualKg = proofDraft.actualKg ? Number(proofDraft.actualKg) : pickup.actualKg;
        const photos = proofDraft.photoCount ? Number(proofDraft.photoCount) : pickup.proof.photos;

        return {
          ...pickup,
          actualKg,
          status: 'Proof uploaded',
          proofStatus: 'Awaiting verification',
          varianceNotes: proofDraft.notes || pickup.varianceNotes,
          proof: {
            ...pickup.proof,
            qrScan: proofDraft.qrScan || pickup.proof.qrScan,
            photos,
            weightSlip: actualKg ? `${actualKg} kg scale slip attached` : pickup.proof.weightSlip,
            signature: proofDraft.signature || pickup.proof.signature
          },
          timeline: [...pickup.timeline, 'Proof uploaded by field worker']
        };
        }),
        proofFiles: [proofFile, ...current.proofFiles],
        auditEvents: [
          createAudit(current, 'Field worker', 'Uploaded pickup proof', 'Pickup', pickupId, proofFile.label),
          ...current.auditEvents
        ],
        notifications: [
          createNotification(current, 'Internal', 'Proof ready', `${pickup?.facilityName ?? 'Pickup'} proof ready`, 'Verification analyst can review the collection proof.', pickupId),
          ...current.notifications
        ]
      };
    });
  }

  function createReport(draft) {
    commitSnapshot((current) => {
      const report = {
        id: createId('RPT-HYD', current.reports),
        facilityId: draft.facilityId || null,
        facilityName: draft.facilityName || 'All Hyderabad clients',
        framework: draft.framework,
        period: `${draft.startDate || 'Start'} to ${draft.endDate || 'End'}`,
        status: 'Draft',
        diversionRate: draft.diversionRate || 0,
        evidenceSummary: draft.includeEvidence
          ? 'Includes pickups, passports, proof and invoices'
          : 'Summary metrics only'
      };

      return {
        ...current,
        reports: [report, ...current.reports],
        auditEvents: [
          createAudit(current, 'Report recipient', 'Created report draft', 'Report', report.id, `${report.framework} for ${report.period}`),
          ...current.auditEvents
        ],
        notifications: [
          createNotification(current, 'Client', 'Report generated', `${report.framework} draft generated`, 'Report draft is ready for review and export.', report.id),
          ...current.notifications
        ]
      };
    });
  }

  function updateInvoiceStatus(invoiceId, status) {
    commitSnapshot((current) => ({
      ...current,
      invoices: current.invoices.map((invoice) => (invoice.id === invoiceId ? { ...invoice, status } : invoice)),
      auditEvents: [
        createAudit(current, 'Ops admin', 'Changed invoice status', 'Invoice', invoiceId, `Invoice marked ${status}.`),
        ...current.auditEvents
      ],
      notifications: [
        createNotification(current, 'Client', status === 'Paid' ? 'Invoice paid' : 'Invoice due', `Invoice ${invoiceId} ${status}`, 'Billing status has been updated.', invoiceId),
        ...current.notifications
      ]
    }));
  }

  function verifyPassport(passportId, status) {
    commitSnapshot((current) => ({
      ...current,
      passports: current.passports.map((passport) => (passport.id === passportId ? { ...passport, status } : passport)),
      auditEvents: [
        createAudit(current, 'Verification analyst', 'Verified passport', 'DigitalPassport', passportId, `Passport marked ${status}.`),
        ...current.auditEvents
      ],
      notifications: [
        createNotification(current, 'Client', 'Passport updated', `Digital passport ${passportId} ${status}`, 'Chain-of-custody status changed.', passportId),
        ...current.notifications
      ]
    }));
  }

  function markNotificationRead(notificationId) {
    commitSnapshot((current) => ({
      ...current,
      notifications: current.notifications.map((notification) => (
        notification.id === notificationId ? { ...notification, status: 'Read' } : notification
      ))
    }));
  }

  function resolveSupportCase(caseId) {
    commitSnapshot((current) => ({
      ...current,
      supportCases: current.supportCases.map((supportCase) => (
        supportCase.id === caseId ? { ...supportCase, status: 'Resolved' } : supportCase
      )),
      auditEvents: [
        createAudit(current, 'Client success', 'Resolved support case', 'SupportCase', caseId, 'Issue resolved and client notified.'),
        ...current.auditEvents
      ],
      notifications: [
        createNotification(current, 'Client', 'Issue resolved', `Support case ${caseId} resolved`, 'The issue has been marked resolved.', caseId),
        ...current.notifications
      ]
    }));
  }

  function completeFieldPickup(draft) {
    commitSnapshot((current) => {
      const pickup = current.pickups.find((item) => item.id === draft.pickupId);
      const batch = {
        id: createId('WB', current.wasteBatches),
        pickupId: draft.pickupId,
        facilityId: pickup?.facilityId,
        material: draft.material,
        weightKg: Number(draft.weightKg || 0),
        status: 'Created from field app'
      };

      return {
        ...current,
        wasteBatches: [batch, ...current.wasteBatches],
        pickups: current.pickups.map((item) => (
          item.id === draft.pickupId
            ? {
                ...item,
                actualKg: batch.weightKg,
                stream: draft.material,
                status: 'Proof uploaded',
                proofStatus: 'Awaiting verification',
                proof: {
                  qrScan: draft.qrScan,
                  photos: Number(draft.photoCount || 0),
                  weightSlip: `${batch.weightKg} kg field entry`,
                  signature: draft.signature
                },
                varianceNotes: draft.notes || item.varianceNotes,
                timeline: [...item.timeline, 'Completed in field worker mobile flow']
              }
            : item
        )),
        auditEvents: [
          createAudit(current, 'Field worker', 'Completed field pickup', 'WasteBatch', batch.id, `${batch.material}, ${batch.weightKg} kg`),
          ...current.auditEvents
        ],
        notifications: [
          createNotification(current, 'Internal', 'Pickup completed', `${pickup?.facilityName ?? 'Pickup'} completed`, 'Proof and batch are ready for verification.', draft.pickupId),
          ...current.notifications
        ]
      };
    });
  }

  function resetPortalData() {
    setSnapshot(portalService.resetPortalSnapshot());
  }

  return {
    data: snapshot,
    actions: {
      createFacility,
      createPickup,
      createSupportCase,
      uploadPickupProof,
      reviewPickup,
      createReport,
      updateInvoiceStatus,
      verifyPassport,
      markNotificationRead,
      resolveSupportCase,
      completeFieldPickup,
      resetPortalData
    }
  };
}
