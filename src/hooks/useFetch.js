import { useEffect, useState } from 'react';

export function useFetch(url, options) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!url) return;
        let active = true;

        setLoading(true);
        setError(null);

        fetch(url, options)
            .then((res) => {
                if (!res.ok) throw new Error('Request failed');
                return res.json();
            })
            .then((json) => {
                if (active) setData(json);
            })
            .catch((err) => {
                if (active) setError(err.message || 'Unknown error');
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [url, options]);

    return { data, loading, error };
}
