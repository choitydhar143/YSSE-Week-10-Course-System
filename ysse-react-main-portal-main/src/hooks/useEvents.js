import { useCallback, useEffect, useState } from 'react';
import { getEvents } from '../services/api';

export default function useEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchEvents = useCallback(async (signal) => {
    setLoading(true);
    setError('');
    try {
      const data = await getEvents(signal);
      setEvents(data);
    } catch (err) {
      if (err.name !== 'AbortError') setError(err.message || 'Unable to load events.');
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchEvents(controller.signal);
    return () => controller.abort();
  }, [fetchEvents]);

  const retry = () => fetchEvents();
  return { events, loading, error, retry };
}
