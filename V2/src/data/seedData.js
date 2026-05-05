export const facilities = [
  {
    id: 'FCL-HYD-1001',
    name: 'Madhapur Tech Square',
    type: 'Commercial Office',
    area: 'HITEC City, Hyderabad',
    contactName: 'Anika Rao',
    contactRole: 'Building operations',
    plan: 'Pro',
    status: 'Active',
    serviceCadence: 'Daily weekday pickup, 9:00 AM - 10:30 AM',
    billingContact: 'finance@madhapurtechsquare.in',
    wasteStreams: 'Dry recyclables, PET, cardboard',
    reportRecipients: ['Facility manager', 'Finance viewer'],
    monthlyRecurringRevenue: 12999,
    diversionRate: 78,
    monthlyWasteKg: 6240,
    co2eAvoidedKg: 3380
  },
  {
    id: 'FCL-HYD-1002',
    name: 'Jubilee One Business Centre',
    type: 'Commercial Complex',
    area: 'Jubilee Hills, Hyderabad',
    contactName: 'Kiran Mehta',
    contactRole: 'Admin office',
    plan: 'Starter',
    status: 'Onboarding',
    serviceCadence: 'Three pickups per week, 11:00 AM - 1:00 PM',
    billingContact: 'accounts@jubileeone.in',
    wasteStreams: 'Paper, cardboard, mixed dry',
    reportRecipients: ['Facility manager'],
    monthlyRecurringRevenue: 4999,
    diversionRate: 64,
    monthlyWasteKg: 3150,
    co2eAvoidedKg: 1510
  },
  {
    id: 'FCL-HYD-1003',
    name: 'Financial District Workspace',
    type: 'IT Park',
    area: 'Nanakramguda, Hyderabad',
    contactName: 'Priya Menon',
    contactRole: 'Operations lead',
    plan: 'Enterprise',
    status: 'Active',
    serviceCadence: 'Daily pickup plus e-waste callout window',
    billingContact: 'finance@fdworkspace.in',
    wasteStreams: 'PET, cardboard, e-waste',
    reportRecipients: ['Facility manager', 'Report recipient', 'Finance viewer'],
    monthlyRecurringRevenue: 38900,
    diversionRate: 83,
    monthlyWasteKg: 9100,
    co2eAvoidedKg: 4960
  }
];

export const pickups = [
  {
    id: 'PKP-2026-0502-01',
    facilityId: 'FCL-HYD-1001',
    scheduledWindow: 'May 5, 2026, 9:00 AM - 10:30 AM',
    stream: 'Dry recyclables',
    status: 'Scheduled',
    expectedKg: 220,
    actualKg: null,
    proofStatus: 'Pending',
    routeOwner: 'Route A',
    assignedVehicle: 'TS09 WT 2145',
    fieldWorker: 'Field worker A',
    verificationDecision: 'Awaiting collection',
    varianceNotes: 'No variance yet.',
    timeline: ['Scheduled by ops desk', 'Route assigned'],
    proof: {
      qrScan: 'Pending',
      photos: 0,
      weightSlip: 'Pending',
      signature: 'Pending'
    }
  },
  {
    id: 'PKP-2026-0502-02',
    facilityId: 'FCL-HYD-1003',
    scheduledWindow: 'May 5, 2026, 12:00 PM - 1:30 PM',
    stream: 'PET, cardboard, e-waste',
    status: 'In transit',
    expectedKg: 340,
    actualKg: null,
    proofStatus: 'Driver en route',
    routeOwner: 'Route B',
    assignedVehicle: 'TS10 WT 8821',
    fieldWorker: 'Field worker B',
    verificationDecision: 'Awaiting collection',
    varianceNotes: 'Collection team en route.',
    timeline: ['Scheduled by ops desk', 'Route assigned', 'Vehicle departed depot'],
    proof: {
      qrScan: 'Pending',
      photos: 0,
      weightSlip: 'Pending',
      signature: 'Pending'
    }
  },
  {
    id: 'PKP-2026-0501-04',
    facilityId: 'FCL-HYD-1001',
    scheduledWindow: 'May 1, 2026, 5:00 PM',
    stream: 'Mixed dry',
    status: 'Verified',
    expectedKg: 210,
    actualKg: 226,
    proofStatus: 'Photos, QR scan, signature',
    routeOwner: 'Route A',
    assignedVehicle: 'TS09 WT 2145',
    fieldWorker: 'Field worker A',
    verificationDecision: 'Accepted',
    varianceNotes: 'Actual weight 16 kg above expected; accepted after photo and scale-slip match.',
    timeline: ['Scheduled', 'QR scanned at facility', 'Weight captured', 'Facility signature saved', 'Verified by analyst'],
    proof: {
      qrScan: 'Verified FCL-HYD-1001',
      photos: 4,
      weightSlip: '226 kg scale slip attached',
      signature: 'Signed by facility desk'
    }
  },
  {
    id: 'PKP-2026-0501-02',
    facilityId: 'FCL-HYD-1002',
    scheduledWindow: 'May 1, 2026, 11:00 AM',
    stream: 'Paper and cardboard',
    status: 'Issue raised',
    expectedKg: 120,
    actualKg: 84,
    proofStatus: 'Photo mismatch review',
    routeOwner: 'Verification desk',
    assignedVehicle: 'TS11 WT 4088',
    fieldWorker: 'Field worker C',
    verificationDecision: 'Needs clarification',
    varianceNotes: 'Actual weight 36 kg below expected and one photo does not match the tagged collection point.',
    timeline: ['Scheduled', 'QR scanned at facility', 'Weight captured', 'Photo mismatch flagged'],
    proof: {
      qrScan: 'Verified FCL-HYD-1002',
      photos: 2,
      weightSlip: '84 kg scale slip attached',
      signature: 'Signed by security desk'
    }
  }
];

export const passports = [
  {
    id: 'DPP-HYD-2026-0419',
    batchId: 'WB-20260501-4821',
    facilityId: 'FCL-HYD-1001',
    material: 'PET and cardboard',
    weightKg: 226,
    recycler: 'Hyderabad Green Recovery',
    chainOfCustody: 'Collected -> Weighed -> Verified -> Recycler intake',
    status: 'Verified',
    carbonKg: 154
  },
  {
    id: 'DPP-HYD-2026-0413',
    batchId: 'WB-20260430-7710',
    facilityId: 'FCL-HYD-1003',
    material: 'E-waste',
    weightKg: 48,
    recycler: 'Telangana E-Recover',
    chainOfCustody: 'Collected -> Secure bin -> Recycler intake',
    status: 'Awaiting recycler proof',
    carbonKg: 96
  },
  {
    id: 'DPP-HYD-2026-0398',
    batchId: 'WB-20260429-3159',
    facilityId: 'FCL-HYD-1002',
    material: 'Paper and cardboard',
    weightKg: 84,
    recycler: 'Deccan Paper Cycle',
    chainOfCustody: 'Collected -> Weight variance -> Review',
    status: 'Needs review',
    carbonKg: 50
  }
];

export const wasteBatches = [
  {
    id: 'WB-20260501-4821',
    pickupId: 'PKP-2026-0501-04',
    facilityId: 'FCL-HYD-1001',
    material: 'PET and cardboard',
    weightKg: 226,
    status: 'Passport issued'
  },
  {
    id: 'WB-20260430-7710',
    pickupId: 'PKP-2026-0502-02',
    facilityId: 'FCL-HYD-1003',
    material: 'E-waste',
    weightKg: 48,
    status: 'Awaiting recycler proof'
  }
];

export const proofFiles = [
  {
    id: 'PRF-001',
    pickupId: 'PKP-2026-0501-04',
    type: 'Photo',
    label: 'Collection bay photo set',
    status: 'Accepted'
  },
  {
    id: 'PRF-002',
    pickupId: 'PKP-2026-0501-04',
    type: 'Signature',
    label: 'Facility desk receipt',
    status: 'Accepted'
  },
  {
    id: 'PRF-003',
    pickupId: 'PKP-2026-0501-02',
    type: 'Photo',
    label: 'Collection point mismatch',
    status: 'Needs clarification'
  }
];

export const reports = [
  {
    id: 'BRSR-Q1-2026',
    facilityId: 'FCL-HYD-1001',
    framework: 'BRSR Principle 6',
    period: 'Q1 FY 2026-27',
    status: 'Ready to export',
    diversionRate: 78,
    evidenceSummary: '17 verified pickups, 14 passports'
  },
  {
    id: 'ESG-APR-2026',
    facilityId: 'FCL-HYD-1003',
    framework: 'ESG waste evidence pack',
    period: 'April 2026',
    status: 'Draft',
    diversionRate: 83,
    evidenceSummary: '23 verified pickups, 21 passports'
  },
  {
    id: 'CARBON-APR-2026',
    facilityId: null,
    framework: 'Carbon estimate',
    period: 'April 2026',
    status: 'Needs verification',
    diversionRate: 76,
    evidenceSummary: 'Pending recycler certificates'
  }
];

export const invoices = [
  {
    id: 'INV-HYD-2026-0501',
    facilityId: 'FCL-HYD-1001',
    period: 'April 2026',
    amount: 12999,
    status: 'Due',
    dueDate: 'May 10, 2026'
  },
  {
    id: 'INV-HYD-2026-0502',
    facilityId: 'FCL-HYD-1003',
    period: 'April 2026',
    amount: 38900,
    status: 'Paid',
    dueDate: 'May 6, 2026'
  },
  {
    id: 'INV-HYD-2026-0503',
    facilityId: 'FCL-HYD-1002',
    period: 'Onboarding deposit',
    amount: 4999,
    status: 'Pending setup',
    dueDate: 'May 8, 2026'
  }
];

export const supportCases = [
  {
    id: 'CASE-118',
    title: 'Weight variance at Jubilee One',
    owner: 'Verification desk',
    status: 'Open',
    priority: 'High'
  },
  {
    id: 'CASE-112',
    title: 'Need April BRSR export for board review',
    owner: 'Client success',
    status: 'In progress',
    priority: 'Medium'
  },
  {
    id: 'CASE-106',
    title: 'Add second collection point at Tower B',
    owner: 'Ops planning',
    status: 'Scheduled',
    priority: 'Low'
  }
];

export const notifications = [
  {
    id: 'NOT-001',
    audience: 'Client',
    type: 'Pickup completed',
    title: 'Madhapur Tech Square pickup verified',
    body: 'Collection proof and digital passport are ready for review.',
    status: 'Unread',
    relatedId: 'PKP-2026-0501-04',
    createdAt: 'May 1, 2026 6:10 PM'
  },
  {
    id: 'NOT-002',
    audience: 'Internal',
    type: 'Proof review',
    title: 'Jubilee One proof needs clarification',
    body: 'Weight variance and photo mismatch require verification desk action.',
    status: 'Unread',
    relatedId: 'PKP-2026-0501-02',
    createdAt: 'May 1, 2026 12:40 PM'
  },
  {
    id: 'NOT-003',
    audience: 'Client',
    type: 'Invoice due',
    title: 'April invoice due for Madhapur Tech Square',
    body: 'Invoice INV-HYD-2026-0501 is due on May 10, 2026.',
    status: 'Read',
    relatedId: 'INV-HYD-2026-0501',
    createdAt: 'May 2, 2026 9:00 AM'
  }
];

export const auditEvents = [
  {
    id: 'AUD-001',
    actor: 'Verification analyst',
    action: 'Verified pickup proof',
    entity: 'Pickup',
    entityId: 'PKP-2026-0501-04',
    timestamp: 'May 1, 2026 6:08 PM',
    summary: 'Accepted QR, photos, weight slip and signature.'
  },
  {
    id: 'AUD-002',
    actor: 'Ops admin',
    action: 'Created invoice',
    entity: 'Invoice',
    entityId: 'INV-HYD-2026-0501',
    timestamp: 'May 2, 2026 8:55 AM',
    summary: 'April 2026 invoice generated for client review.'
  },
  {
    id: 'AUD-003',
    actor: 'Report recipient',
    action: 'Exported report',
    entity: 'Report',
    entityId: 'BRSR-Q1-2026',
    timestamp: 'May 2, 2026 10:15 AM',
    summary: 'BRSR Principle 6 evidence export downloaded.'
  }
];

export const users = [
  {
    id: 'USR-001',
    name: 'Client facility manager',
    role: 'Facility manager',
    access: 'Pickups, proof, passports, invoices, reports',
    status: 'Scoped',
    permissions: ['View facility dashboard', 'Open support cases', 'Download reports']
  },
  {
    id: 'USR-002',
    name: 'Report recipient',
    role: 'Read-only reporting',
    access: 'Generated ESG and BRSR reports',
    status: 'Scoped',
    permissions: ['View generated reports', 'Download evidence exports']
  },
  {
    id: 'USR-003',
    name: 'WasteOS ops admin',
    role: 'Ops admin',
    access: 'Facilities, pickups, proof, passports, invoices, reports, support cases',
    status: 'Internal',
    permissions: ['Manage schedules', 'Assign routes', 'Export reports', 'Resolve support cases']
  },
  {
    id: 'USR-004',
    name: 'WasteOS field worker',
    role: 'Field worker',
    access: 'Assigned routes, QR scan, proof capture, signatures',
    status: 'Internal',
    permissions: ['View assigned pickups', 'Upload proof', 'Capture weight and signature']
  },
  {
    id: 'USR-005',
    name: 'WasteOS verification analyst',
    role: 'Verification analyst',
    access: 'Proof review, passport verification, support cases',
    status: 'Internal',
    permissions: ['Review proof', 'Accept or reject verification', 'Request clarification']
  },
  {
    id: 'USR-006',
    name: 'Client finance viewer',
    role: 'Finance viewer',
    access: 'Invoices, payment status, monthly service usage',
    status: 'Scoped',
    permissions: ['View invoices', 'Download billing history']
  }
];

export const roles = [
  {
    id: 'client_manager',
    label: 'Client manager',
    scope: 'Client',
    description: 'Facility manager who tracks service delivery, proof, invoices, and reports.'
  },
  {
    id: 'finance_viewer',
    label: 'Finance viewer',
    scope: 'Client',
    description: 'Billing-focused client user with invoice and payment access.'
  },
  {
    id: 'report_recipient',
    label: 'Report recipient',
    scope: 'Client',
    description: 'Read-only stakeholder who receives generated BRSR and ESG reports.'
  },
  {
    id: 'ops_admin',
    label: 'Ops admin',
    scope: 'Internal',
    description: 'WasteOS operator who schedules pickups and manages route execution.'
  },
  {
    id: 'field_worker',
    label: 'Field worker',
    scope: 'Internal',
    description: 'Mobile user who captures QR, photo, weight, and signature proof.'
  },
  {
    id: 'verification_analyst',
    label: 'Verification analyst',
    scope: 'Internal',
    description: 'Reviewer who accepts, rejects, or requests clarification on collection proof.'
  }
];

export const backendEntities = [
  {
    name: 'facilities',
    purpose: 'Commercial client locations and service configuration',
    keyFields: ['id', 'name', 'area', 'plan', 'serviceCadence', 'status']
  },
  {
    name: 'users',
    purpose: 'Client and internal users with role-based access',
    keyFields: ['id', 'name', 'role', 'facilityId', 'status']
  },
  {
    name: 'pickups',
    purpose: 'Scheduled and completed collection jobs',
    keyFields: ['id', 'facilityId', 'scheduledWindow', 'status', 'routeOwner']
  },
  {
    name: 'waste_batches',
    purpose: 'Measured material batches generated from pickups',
    keyFields: ['id', 'pickupId', 'material', 'weightKg', 'status']
  },
  {
    name: 'proof_files',
    purpose: 'QR scans, photos, weight slips and signatures',
    keyFields: ['id', 'pickupId', 'type', 'storageUrl', 'status']
  },
  {
    name: 'digital_passports',
    purpose: 'Chain-of-custody and recycler evidence for verified batches',
    keyFields: ['id', 'batchId', 'recycler', 'carbonKg', 'status']
  },
  {
    name: 'invoices',
    purpose: 'Billing status for subscription and pickup charges',
    keyFields: ['id', 'facilityId', 'period', 'amount', 'status']
  },
  {
    name: 'reports',
    purpose: 'BRSR, ESG and carbon evidence exports',
    keyFields: ['id', 'facilityId', 'framework', 'period', 'status']
  },
  {
    name: 'support_cases',
    purpose: 'Client requests, verification issues and operational escalations',
    keyFields: ['id', 'title', 'owner', 'priority', 'status']
  },
  {
    name: 'audit_events',
    purpose: 'Immutable trace of critical actions',
    keyFields: ['id', 'actor', 'action', 'entity', 'entityId', 'timestamp']
  },
  {
    name: 'notifications',
    purpose: 'Client and internal alerts triggered by workflow events',
    keyFields: ['id', 'audience', 'type', 'title', 'status', 'relatedId']
  }
];
