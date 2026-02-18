const API_BASE = '/api';

export const fetchIncidents = async (params) => {
  const queryString = new URLSearchParams(params).toString();
  const response = await fetch(`${API_BASE}/incidents?${queryString}`);
  if (!response.ok) throw new Error('Failed to fetch incidents');
  return response.json();
};

export const fetchIncident = async (id) => {
  const response = await fetch(`${API_BASE}/incidents/${id}`);
  if (!response.ok) throw new Error('Failed to fetch incident');
  return response.json();
};

export const createIncident = async (data) => {
  const response = await fetch(`${API_BASE}/incidents`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.errors?.join(', ') || 'Failed to create incident');
  }
  return response.json();
};

export const updateIncident = async (id, data) => {
  const response = await fetch(`${API_BASE}/incidents/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.errors?.join(', ') || 'Failed to update incident');
  }
  return response.json();
};
