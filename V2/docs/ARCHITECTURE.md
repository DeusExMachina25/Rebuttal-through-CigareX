# WasteOS V2 Architecture

## Goal

WasteOS V2 is designed as one operational product, not a collection of disconnected screens. It serves three views over the same data:

- Client portal: facility managers see pickups, proof, passports, invoices, and reports.
- Internal ops console: WasteOS admins verify collections, resolve issues, update statuses, and prepare reports.
- Field workspace: collection workers capture QR, weight, photo count, signature, and notes.

## Frontend Layers

```text
pages -> services -> data/API
  |         |
  v         v
components utils
```

- `pages/`: route-level business screens.
- `components/`: reusable UI primitives with no product-specific data fetching.
- `services/`: backend boundary. Pages do not import seed data directly.
- `hooks/`: app state and action orchestration. This is the integration point that will later call the backend service.
- `data/`: local MVP seed data used by the browser-persisted adapter until the backend is connected.
- `utils/`: formatting and domain calculations such as carbon estimates.
- `config/`: navigation and app-level static configuration.

## Primary Domain Model

- Facility: client site under WasteOS service.
- Pickup: scheduled or completed collection event.
- Collection proof: QR, photo, weight, signature, and review status.
- Waste batch: measured material created from a pickup.
- Digital passport: chain-of-custody and recycler evidence for a batch.
- Report: BRSR/ESG/carbon evidence export.
- Invoice: billing record linked to facility and service period.
- Support case: operational issue or client request.
- User: facility manager, report recipient, ops admin, verification analyst, or finance user.
- Notification: client or internal alert created by workflow events.
- Audit event: immutable operational trace for critical changes.
- Proof file: QR, photo, weight slip, or signature evidence linked to a pickup.

## Production Requirements

- Authentication and role-based access before live client usage.
- Audit trail for every status change and report export.
- Immutable storage references for photos and signed proof.
- Verification workflow before carbon or ESG figures are marked final.
- Backend validation for all form submissions.
- Clear separation between estimates and verified compliance claims.

## First Live Workflow

The first production workflow should be:

1. Ops admin schedules pickup.
2. Field worker captures QR, photos, weight, and signature.
3. Verification analyst accepts, rejects, or requests clarification.
4. Verified pickup creates or updates a digital waste passport.
5. Client manager sees proof, passport, invoice, and report evidence.
6. Report recipient downloads BRSR/ESG export.

Every state-changing workflow should also create:

- Audit event for accountability.
- Notification for the relevant client or internal user group.
