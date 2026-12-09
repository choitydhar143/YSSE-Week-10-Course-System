const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

async function request(endpoint, signal) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, { signal });
  if (!response.ok) {
    throw new Error(`The server returned ${response.status}. Please try again.`);
  }
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error('The API returned an unexpected data format.');
  return data;
}
export const getNotices = (signal) => request('/notices', signal);
export const getEvents = (signal) => request('/events', signal);
export { API_BASE_URL };
