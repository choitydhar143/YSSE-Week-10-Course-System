import { useCallback, useEffect, useState } from 'react';
import { getNotices } from '../services/api';

export default function useNotices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchNotices = useCallback(async (signal) => {
    setLoading(true);
    setError('');
    try {
      const data = await getNotices(signal);
      setNotices(data);
    } catch (err) {
      if (err.name !== 'AbortError') setError(err.message || 'Unable to load notices.');
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchNotices(controller.signal);
    return () => controller.abort();
  }, [fetchNotices]);

  const retry = () => fetchNotices();
  return { notices, loading, error, retry };
}
