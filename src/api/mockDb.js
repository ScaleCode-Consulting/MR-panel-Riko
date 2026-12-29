/**
 * Mock Fixtures & In-Memory Store for MR Portal Screen Flows
 * Matches the RIKO Frontend Flow Specification data model so the UI can be
 * verified end-to-end before live Javalin endpoints are wired.
 */

const todayIso = () => new Date().toISOString().slice(0, 10);

const daysAgoIso = (days) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
};

export const DEMO_MR_ACCOUNT = {
  id: 'mr-104',
  employeeId: 'RIKO-WB-104',
  role: 'MR',
  capabilities: [],
  name: 'Subhajit Chatterjee',
  mobile: '9830011223',
  email: 'subhajit.mr@rikolabsandresearch.in',
  qualification: 'B.Pharm',
  dob: '1994-06-15',
  gender: 'Male',
  territory: 'Paschim Medinipur & Kharagpur',
  photoUrl: null,
  active: true,
  verified: true,
};

export const mockState = {
  authenticated: false,
  processedUuids: new Map(),
  doctors: [
    {
      id: 'doc-1',
      name: 'Dr. Anirban Sen',
      qualification: 'MBBS, MD (General Medicine)',
      area: 'Kharagpur Town',
      specialty: 'General Medicine',
      createdAt: daysAgoIso(20),
    },
    {
      id: 'doc-2',
      name: 'Dr. Moumita Dasgupta',
      qualification: 'MBBS, DGO',
      area: 'Balichak',
      specialty: 'Gynaecology & Obstetrics',
      createdAt: daysAgoIso(14),
    },
    {
      id: 'doc-3',
      name: 'Dr. Soumen Maity',
      qualification: 'MBBS, DCH',
      area: 'Medinipur Sadar',
      specialty: 'Paediatrics',
      createdAt: daysAgoIso(8),
    },
  ],
  shops: [
    {
      id: 'shop-1',
      name: 'Sebayan Medical Hall',
      location: 'Balichak Station Road, Paschim Medinipur',
      gstin: '19AABCS1429B1Z5',
      createdAt: daysAgoIso(22),
    },
    {
      id: 'shop-2',
      name: 'Kharagpur Care Pharmacy',
      location: 'Inda, Kharagpur',
      gstin: '',
      createdAt: daysAgoIso(12),
    },
    {
      id: 'shop-3',
      name: 'Maa Tara Drug House',
      location: 'Gholui Bazaar, Paschim Medinipur',
      gstin: '19AAACM3025E1Z1',
      createdAt: daysAgoIso(5),
    },
  ],
  visits: [
    {
      id: 'vis-101',
      entityType: 'DOCTOR',
      entityId: 'doc-1',
      entityName: 'Dr. Anirban Sen',
      entitySub: 'Kharagpur Town · General Medicine',
      visitDate: todayIso(),
      note: 'Detailed new gastro-protective formulation samples.',
      createdAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    },
    {
      id: 'vis-102',
      entityType: 'SHOP',
      entityId: 'shop-1',
      entityName: 'Sebayan Medical Hall',
      entitySub: 'Balichak Station Road, Paschim Medinipur',
      visitDate: todayIso(),
      note: 'Checked stock availability and upcoming replenishment.',
      createdAt: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
    },
    {
      id: 'vis-103',
      entityType: 'DOCTOR',
      entityId: 'doc-2',
      entityName: 'Dr. Moumita Dasgupta',
      entitySub: 'Balichak · Gynaecology & Obstetrics',
      visitDate: daysAgoIso(2),
      note: 'Follow-up on iron & folic acid syrup prescription feedback.',
      createdAt: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
    },
  ],
  activities: [
    {
      id: 'act-201',
      type: 'SALE',
      activityDate: todayIso(),
      amount: 14500,
      entityType: 'SHOP',
      entityId: 'shop-1',
      entityName: 'Sebayan Medical Hall',
      note: 'Field-reported monthly order booking.',
      createdAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
    },
    {
      id: 'act-202',
      type: 'COLLECTION',
      activityDate: todayIso(),
      amount: 9200,
      entityType: 'SHOP',
      entityId: 'shop-2',
      entityName: 'Kharagpur Care Pharmacy',
      note: 'Field-reported collection against prior supply.',
      createdAt: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    },
    {
      id: 'act-203',
      type: 'SALE',
      activityDate: daysAgoIso(3),
      amount: 18750,
      entityType: 'SHOP',
      entityName: 'Maa Tara Drug House',
      entityId: 'shop-3',
      note: 'Initial stockist placement order.',
      createdAt: new Date(Date.now() - 72 * 3600 * 1000).toISOString(),
    },
  ],
};
