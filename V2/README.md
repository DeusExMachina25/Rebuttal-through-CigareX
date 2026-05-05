# WasteOS V2

WasteOS V2 is the MVP workspace for a Hyderabad-based commercial waste logistics service. It combines the client portal, internal operations console, and field worker capture flow around one shared data model.

## MVP Scope

- Facility onboarding for commercial properties.
- Pickup scheduling with route, vehicle, field worker, stream, and expected weight.
- Field proof capture: QR scan, weight, photo count, signature, and notes.
- Verification queue for accepting, rejecting, or requesting clarification.
- Automatic waste batch and digital passport creation after proof is accepted.
- BRSR / ESG report drafts and CSV exports.
- Digital passport, invoice, route sheet, and report CSV exports.
- Client invoices and payment status.
- Users, roles, support cases, notifications, and audit log.
- Backend/database model reference for API planning.

## What Makes This MVP Real

- The app persists changes in browser local storage through `src/services/portalService.js`.
- State-changing workflows create audit events and notifications.
- The proof workflow is connected end to end: schedule pickup -> field capture -> verification -> passport.
- Export buttons download actual CSV files instead of acting as placeholders.
- The service layer is still the only data boundary, so replacing local storage with API calls should not require page rewrites.

## Run Locally

```bash
npm install
npm run dev
```

## Backend Integration Path

Replace the local-storage methods in `src/services/portalService.js` with HTTP calls that follow `docs/API_CONTRACT.md`.

Recommended first backend resources:

- `facilities`
- `pickups`
- `waste_batches`
- `proof_files`
- `digital_passports`
- `invoices`
- `reports`
- `support_cases`
- `notifications`
- `audit_events`
