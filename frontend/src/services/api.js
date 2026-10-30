// LifeDrop API Service Client

const API_BASE = '/api/donors';
const HEALTH_URL = '/api/health';

export const checkServerHealth = async () => {
  try {
    const res = await fetch(HEALTH_URL, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error('Health check failed');
    return { isOnline: true, data: await res.json() };
  } catch (error) {
    return { isOnline: false, error: error.message };
  }
};

export const getDonors = async (filters = {}) => {
  const query = new URLSearchParams();
  if (filters.bloodGroup && filters.bloodGroup !== 'ALL') {
    query.append('bloodGroup', filters.bloodGroup);
  }
  if (filters.city && filters.city.trim() !== '') {
    query.append('city', filters.city.trim());
  }
  if (filters.available !== undefined && filters.available !== '') {
    query.append('available', filters.available);
  }
  if (filters.search && filters.search.trim() !== '') {
    query.append('search', filters.search.trim());
  }

  const url = `${API_BASE}${query.toString() ? `?${query.toString()}` : ''}`;
  const res = await fetch(url);
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Failed to fetch donors');
  }
  return data;
};

export const getStats = async () => {
  const res = await fetch(`${API_BASE}/stats`);
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Failed to fetch statistics');
  }
  return data;
};

export const createDonor = async (donorData) => {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(donorData)
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Failed to register donor');
  }
  return data;
};

export const updateDonorAvailability = async (id) => {
  const res = await fetch(`${API_BASE}/${id}/availability`, {
    method: 'PATCH'
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Failed to update availability');
  }
  return data;
};

export const removeDonor = async (id) => {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE'
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Failed to delete donor');
  }
  return data;
};

export const triggerSeed = async (force = false) => {
  const res = await fetch(`${API_BASE}/seed${force ? '?force=true' : ''}`, {
    method: 'POST'
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Failed to seed sample donors');
  }
  return data;
};
