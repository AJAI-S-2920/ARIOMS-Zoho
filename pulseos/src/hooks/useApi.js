import { useEffect, useState } from 'react';

export function useApi(requestFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    const run = async () => {
      try {
        setLoading(true);
        const response = await requestFn();
        if (mounted) {
          setData(response?.data ?? response);
          setError(null);
        }
      } catch (err) {
        if (mounted) {
          setError(err.message || 'Something went wrong');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    run();
    return () => {
      mounted = false;
    };
  }, deps);

  return { data, loading, error };
}
