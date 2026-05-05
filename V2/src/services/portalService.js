import {
  facilities,
  auditEvents,
  backendEntities,
  invoices,
  passports,
  pickups,
  notifications,
  proofFiles,
  reports,
  roles,
  supportCases,
  users,
  wasteBatches
} from '../data/seedData.js';

const STORAGE_KEY = 'wasteos.v2.portalSnapshot';

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function getSeedSnapshot() {
  return {
    facilities: clone(facilities),
    pickups: clone(pickups),
    passports: clone(passports),
    reports: clone(reports),
    invoices: clone(invoices),
    supportCases: clone(supportCases),
    users: clone(users),
    roles: clone(roles),
    wasteBatches: clone(wasteBatches),
    proofFiles: clone(proofFiles),
    notifications: clone(notifications),
    auditEvents: clone(auditEvents),
    backendEntities: clone(backendEntities)
  };
}

function attachFacilityName(rows, facilityRows) {
  return rows.map((row) => {
    const facility = facilityRows.find((item) => item.id === row.facilityId);
    return {
      ...row,
      facilityName: facility?.name ?? 'All Hyderabad clients'
    };
  });
}

function hydrateSnapshot(snapshot) {
  const base = getSeedSnapshot();
  const merged = {
    ...base,
    ...snapshot,
    backendEntities: base.backendEntities,
    roles: snapshot?.roles ?? base.roles,
    users: snapshot?.users ?? base.users
  };

  return {
    ...merged,
    pickups: attachFacilityName(merged.pickups, merged.facilities),
    passports: attachFacilityName(merged.passports, merged.facilities),
    reports: attachFacilityName(merged.reports, merged.facilities),
    invoices: attachFacilityName(merged.invoices, merged.facilities),
    wasteBatches: attachFacilityName(merged.wasteBatches, merged.facilities)
  };
}

export const portalService = {
  storageKey: STORAGE_KEY,

  getPortalSnapshot() {
    if (typeof window === 'undefined') return hydrateSnapshot(getSeedSnapshot());

    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return hydrateSnapshot(stored ? JSON.parse(stored) : getSeedSnapshot());
    } catch (error) {
      console.warn('Unable to load WasteOS local snapshot.', error);
      return hydrateSnapshot(getSeedSnapshot());
    }
  },

  savePortalSnapshot(snapshot) {
    if (typeof window === 'undefined') return;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch (error) {
      console.warn('Unable to save WasteOS local snapshot.', error);
    }
  },

  resetPortalSnapshot() {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY);
    }

    return hydrateSnapshot(getSeedSnapshot());
  },

  hydrateSnapshot
};
