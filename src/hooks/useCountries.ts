import { useCallback, useEffect, useState } from 'react';
import { fetchCountries } from '../api/countries';
import type { Country } from '../types/country';

export interface UseCountriesResult {
  countries: Country[];
  loading: boolean;
  error: string | null;
  retry: () => void;
}

export function useCountries(): UseCountriesResult {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState<number>(0);

  const retry = useCallback(() => {
    setReloadTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCountries() {
      setLoading(true);
      setError(null);

      try {
        const data: Country[] = await fetchCountries();
        if (!controller.signal.aborted) {
          setCountries(data);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Ocurrió un error al consultar los países.',
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadCountries();

    return () => {
      controller.abort();
    };
  }, [reloadTick]);

  return { countries, loading, error, retry };
}