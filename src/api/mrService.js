import { ApiError, apiRequest } from './client';
import { DEMO_MR_ACCOUNT, mockState } from './mockDb';

export const IS_MOCK_MODE = import.meta.env.VITE_USE_MOCK !== 'false';

const delay = (ms = 260) => new Promise((resolve) => window.setTimeout(resolve, ms));

const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

function assertAuthenticated() {
  if (!mockState.authenticated) {
    throw new ApiError({
      status: 401,
      code: 'UNAUTHORIZED',
      message: 'Your session has expired. Please sign in again.',
    });
  }
}

function getPeriodCutoff(period) {
  const now = new Date();
  if (period === 'week') {
    const d = new Date(now);
    d.setDate(d.getDate() - 7);
    return d.toISOString().slice(0, 10);
  }
  if (period === 'month') {
    const d = new Date(now);
    d.setDate(d.getDate() - 30);
    return d.toISOString().slice(0, 10);
  }
  return now.toISOString().slice(0, 10);
}

/**
 * Auth & Session API
 */
export const authApi = {
  async getSession() {
    if (!IS_MOCK_MODE) {
      return apiRequest('/auth/session');
    }
    await delay(180);
    if (!mockState.authenticated) {
      return { authenticated: false, user: null };
    }
    return { authenticated: true, user: DEMO_MR_ACCOUNT };
  },

  async login({ identifier, password }) {
    if (!IS_MOCK_MODE) {
      return apiRequest('/auth/login', {
        method: 'POST',
        body: { identifier: identifier.trim(), password },
      });
    }
    await delay(320);
    const id = (identifier || '').trim().toLowerCase();
    const validIds = [
      DEMO_MR_ACCOUNT.mobile,
      DEMO_MR_ACCOUNT.email.toLowerCase(),
      DEMO_MR_ACCOUNT.employeeId.toLowerCase(),
    ];
    if (!validIds.includes(id) || password !== 'riko1234') {
      throw new ApiError({
        status: 401,
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid identifier or password.',
      });
    }
    mockState.authenticated = true;
    return { authenticated: true, user: DEMO_MR_ACCOUNT };
  },

  async logout() {
    if (!IS_MOCK_MODE) {
      return apiRequest('/auth/logout', { method: 'POST' });
    }
    await delay(150);
    mockState.authenticated = false;
    return { success: true };
  },
};

/**
 * Medical Representative (MR) Portal API
 * Routes follow Javalin REST conventions under `/api/mr/*`.
 */
export const mrApi = {
  async getDashboardSummary({ period = 'today' } = {}) {
    if (!IS_MOCK_MODE) {
      return apiRequest(`/mr/dashboard?period=${encodeURIComponent(period)}`);
    }
    await delay();
    assertAuthenticated();
    const cutoff = getPeriodCutoff(period);
    const visits = mockState.visits.filter((v) => v.visitDate >= cutoff);
    const activities = mockState.activities.filter((a) => a.activityDate >= cutoff);

    const salesTotal = activities
      .filter((a) => a.type === 'SALE')
      .reduce((sum, a) => sum + a.amount, 0);
    const collectionsTotal = activities
      .filter((a) => a.type === 'COLLECTION')
      .reduce((sum, a) => sum + a.amount, 0);

    return {
      period,
      visitCount: visits.length,
      salesTotal,
      collectionsTotal,
      doctorCount: mockState.doctors.length,
      shopCount: mockState.shops.length,
      recentVisits: mockState.visits.slice(0, 3),
      recentActivities: mockState.activities.slice(0, 3),
    };
  },

  async listDoctors({ search = '' } = {}) {
    if (!IS_MOCK_MODE) {
      const qs = search ? `?search=${encodeURIComponent(search)}` : '';
      return apiRequest(`/mr/doctors${qs}`);
    }
    await delay();
    assertAuthenticated();
    const q = search.trim().toLowerCase();
    const items = q
      ? mockState.doctors.filter(
          (d) =>
            d.name.toLowerCase().includes(q) ||
            d.area.toLowerCase().includes(q) ||
            d.specialty.toLowerCase().includes(q) ||
            d.qualification.toLowerCase().includes(q)
        )
      : mockState.doctors;
    return { items: [...items] };
  },

  async createDoctor(payload) {
    if (!IS_MOCK_MODE) {
      return apiRequest('/mr/doctors', { method: 'POST', body: payload });
    }
    await delay();
    assertAuthenticated();
    const name = (payload.name || '').trim();
    const qualification = (payload.qualification || '').trim();
    const area = (payload.area || '').trim();
    const specialty = (payload.specialty || '').trim();

    if (!name || !qualification || !area || !specialty) {
      throw new ApiError({
        status: 400,
        code: 'VALIDATION_ERROR',
        message: 'Name, qualification, area, and specialty are required.',
      });
    }

    const created = {
      id: `doc-${Date.now()}`,
      name,
      qualification,
      area,
      specialty,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    mockState.doctors.unshift(created);
    return created;
  },

  async updateDoctor(id, payload) {
    if (!IS_MOCK_MODE) {
      return apiRequest(`/mr/doctors/${encodeURIComponent(id)}`, {
        method: 'PUT',
        body: payload,
      });
    }
    await delay();
    assertAuthenticated();
    const idx = mockState.doctors.findIndex((d) => d.id === id);
    if (idx === -1) {
      throw new ApiError({
        status: 404,
        code: 'NOT_FOUND',
        message: 'Doctor record not found.',
      });
    }
    const updated = {
      ...mockState.doctors[idx],
      name: payload.name.trim(),
      qualification: payload.qualification.trim(),
      area: payload.area.trim(),
      specialty: payload.specialty.trim(),
    };
    mockState.doctors[idx] = updated;
    return updated;
  },

  async listShops({ search = '' } = {}) {
    if (!IS_MOCK_MODE) {
      const qs = search ? `?search=${encodeURIComponent(search)}` : '';
      return apiRequest(`/mr/shops${qs}`);
    }
    await delay();
    assertAuthenticated();
    const q = search.trim().toLowerCase();
    const items = q
      ? mockState.shops.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.location.toLowerCase().includes(q) ||
            (s.gstin && s.gstin.toLowerCase().includes(q))
        )
      : mockState.shops;
    return { items: [...items] };
  },

  async createShop(payload) {
    if (!IS_MOCK_MODE) {
      return apiRequest('/mr/shops', { method: 'POST', body: payload });
    }
    await delay();
    assertAuthenticated();
    const name = (payload.name || '').trim();
    const location = (payload.location || '').trim();
    const gstin = (payload.gstin || '').trim().toUpperCase();

    if (!name || !location) {
      throw new ApiError({
        status: 400,
        code: 'VALIDATION_ERROR',
        message: 'Shop name and location are required.',
      });
    }
    if (gstin && !GSTIN_REGEX.test(gstin)) {
      throw new ApiError({
        status: 400,
        code: 'VALIDATION_ERROR',
        message: 'GSTIN must be a valid 15-character alphanumeric code.',
      });
    }

    const created = {
      id: `shop-${Date.now()}`,
      name,
      location,
      gstin,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    mockState.shops.unshift(created);
    return created;
  },

  async updateShop(id, payload) {
    if (!IS_MOCK_MODE) {
      return apiRequest(`/mr/shops/${encodeURIComponent(id)}`, {
        method: 'PUT',
        body: payload,
      });
    }
    await delay();
    assertAuthenticated();
    const idx = mockState.shops.findIndex((s) => s.id === id);
    if (idx === -1) {
      throw new ApiError({
        status: 404,
        code: 'NOT_FOUND',
        message: 'Medical shop record not found.',
      });
    }
    const gstin = (payload.gstin || '').trim().toUpperCase();
    if (gstin && !GSTIN_REGEX.test(gstin)) {
      throw new ApiError({
        status: 400,
        code: 'VALIDATION_ERROR',
        message: 'GSTIN must be a valid 15-character alphanumeric code.',
      });
    }
    const updated = {
      ...mockState.shops[idx],
      name: payload.name.trim(),
      location: payload.location.trim(),
      gstin,
    };
    mockState.shops[idx] = updated;
    return updated;
  },

  async createVisit({ entityType, entityId, visitDate, note, requestUuid }) {
    if (!IS_MOCK_MODE) {
      return apiRequest('/mr/visits', {
        method: 'POST',
        requestUuid,
        body: { entityType, entityId, visitDate, note, requestUuid },
      });
    }
    await delay(320);
    assertAuthenticated();
    if (requestUuid && mockState.processedUuids.has(requestUuid)) {
      return mockState.processedUuids.get(requestUuid);
    }

    if (!['DOCTOR', 'SHOP'].includes(entityType) || !entityId || !visitDate) {
      throw new ApiError({
        status: 400,
        code: 'VALIDATION_ERROR',
        message: 'Select exactly one doctor or medical shop and a visit date.',
      });
    }

    let entityName = '';
    let entitySub = '';
    if (entityType === 'DOCTOR') {
      const doc = mockState.doctors.find((d) => d.id === entityId);
      if (!doc) {
        throw new ApiError({ status: 404, code: 'NOT_FOUND', message: 'Selected doctor not found.' });
      }
      entityName = doc.name;
      entitySub = `${doc.area} · ${doc.specialty}`;
    } else {
      const shop = mockState.shops.find((s) => s.id === entityId);
      if (!shop) {
        throw new ApiError({ status: 404, code: 'NOT_FOUND', message: 'Selected shop not found.' });
      }
      entityName = shop.name;
      entitySub = shop.location;
    }

    const created = {
      id: `vis-${Date.now()}`,
      entityType,
      entityId,
      entityName,
      entitySub,
      visitDate,
      note: (note || '').trim(),
      createdAt: new Date().toISOString(),
    };
    mockState.visits.unshift(created);
    if (requestUuid) {
      mockState.processedUuids.set(requestUuid, created);
    }
    return created;
  },

  async listVisits({ fromDate = '', toDate = '', page = 1, pageSize = 6 } = {}) {
    if (!IS_MOCK_MODE) {
      const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
      if (fromDate) params.set('fromDate', fromDate);
      if (toDate) params.set('toDate', toDate);
      return apiRequest(`/mr/visits?${params.toString()}`);
    }
    await delay();
    assertAuthenticated();
    let items = [...mockState.visits];
    if (fromDate) items = items.filter((v) => v.visitDate >= fromDate);
    if (toDate) items = items.filter((v) => v.visitDate <= toDate);

    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * pageSize;
    return {
      items: items.slice(start, start + pageSize),
      total,
      page: safePage,
      totalPages,
    };
  },

  async createActivity({
    type,
    activityDate,
    amount,
    entityType = null,
    entityId = null,
    note = '',
    requestUuid,
  }) {
    if (!IS_MOCK_MODE) {
      return apiRequest('/mr/activities', {
        method: 'POST',
        requestUuid,
        body: { type, activityDate, amount, entityType, entityId, note, requestUuid },
      });
    }
    await delay(320);
    assertAuthenticated();
    if (requestUuid && mockState.processedUuids.has(requestUuid)) {
      return mockState.processedUuids.get(requestUuid);
    }

    const numericAmount = Number(amount);
    if (!['SALE', 'COLLECTION'].includes(type) || !activityDate || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      throw new ApiError({
        status: 400,
        code: 'VALIDATION_ERROR',
        message: 'Choose SALE or COLLECTION, a date, and a positive amount.',
      });
    }

    let entityName = '';
    if (entityType && entityId) {
      if (entityType === 'DOCTOR') {
        entityName = mockState.doctors.find((d) => d.id === entityId)?.name || '';
      } else if (entityType === 'SHOP') {
        entityName = mockState.shops.find((s) => s.id === entityId)?.name || '';
      }
    }

    const created = {
      id: `act-${Date.now()}`,
      type,
      activityDate,
      amount: Math.round(numericAmount * 100) / 100,
      entityType: entityId ? entityType : null,
      entityId: entityId || null,
      entityName,
      note: (note || '').trim(),
      createdAt: new Date().toISOString(),
    };
    mockState.activities.unshift(created);
    if (requestUuid) {
      mockState.processedUuids.set(requestUuid, created);
    }
    return created;
  },

  async listActivities({ type = 'ALL', fromDate = '', toDate = '', page = 1, pageSize = 6 } = {}) {
    if (!IS_MOCK_MODE) {
      const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
      if (type && type !== 'ALL') params.set('type', type);
      if (fromDate) params.set('fromDate', fromDate);
      if (toDate) params.set('toDate', toDate);
      return apiRequest(`/mr/activities?${params.toString()}`);
    }
    await delay();
    assertAuthenticated();
    let items = [...mockState.activities];
    if (type && type !== 'ALL') items = items.filter((a) => a.type === type);
    if (fromDate) items = items.filter((a) => a.activityDate >= fromDate);
    if (toDate) items = items.filter((a) => a.activityDate <= toDate);

    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * pageSize;
    return {
      items: items.slice(start, start + pageSize),
      total,
      page: safePage,
      totalPages,
    };
  },

  async getProfile() {
    if (!IS_MOCK_MODE) {
      return apiRequest('/mr/profile');
    }
    await delay(180);
    assertAuthenticated();
    return { ...DEMO_MR_ACCOUNT };
  },
};
