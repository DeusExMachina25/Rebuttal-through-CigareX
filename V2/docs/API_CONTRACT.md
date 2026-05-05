# WasteOS V2 API Contract

This is the first backend contract the frontend is shaped around. The current frontend uses `portalService.js` as a mock adapter.

## Facilities

- `GET /api/facilities`
- `POST /api/facilities`
- `PATCH /api/facilities/:id`

Facility fields:

- `id`
- `name`
- `type`
- `area`
- `contactName`
- `contactRole`
- `plan`
- `status`
- `monthlyWasteKg`
- `diversionRate`
- `co2eAvoidedKg`

## Pickups

- `GET /api/pickups`
- `POST /api/pickups`
- `PATCH /api/pickups/:id/status`

Pickup fields:

- `id`
- `facilityId`
- `scheduledWindow`
- `stream`
- `expectedKg`
- `actualKg`
- `status`
- `proofStatus`
- `routeOwner`
- `assignedVehicle`
- `fieldWorker`
- `verificationDecision`
- `varianceNotes`
- `timeline`
- `proof`

Proof fields:

- `qrScan`
- `photos`
- `weightSlip`
- `signature`

Review actions:

- `POST /api/pickups/:id/proof`
- `PATCH /api/pickups/:id/review`

## Digital Passports

- `GET /api/passports`
- `POST /api/passports`

Passport fields:

- `id`
- `batchId`
- `facilityId`
- `material`
- `weightKg`
- `recycler`
- `chainOfCustody`
- `status`
- `carbonKg`

## Reports

- `GET /api/reports`
- `POST /api/reports/export`

Report fields:

- `id`
- `facilityId`
- `framework`
- `period`
- `status`
- `diversionRate`
- `evidenceSummary`

## Invoices

- `GET /api/invoices`
- `PATCH /api/invoices/:id/status`

## Support Cases

- `GET /api/support-cases`
- `POST /api/support-cases`
- `PATCH /api/support-cases/:id`

## Auth And Audit

Required before production:

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/me`
- `GET /api/audit-events`

## Notifications

- `GET /api/notifications`
- `PATCH /api/notifications/:id/read`

Notification fields:

- `id`
- `audience`
- `type`
- `title`
- `body`
- `status`
- `relatedId`
- `createdAt`

## Field Worker Flow

- `GET /api/field/pickups`
- `POST /api/field/pickups/:id/proof`
- `POST /api/waste-batches`

The field app creates proof records and a waste batch, then moves the pickup to verification.
