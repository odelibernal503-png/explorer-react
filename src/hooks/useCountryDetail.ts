import { useCallback, useEffect, useState } from 'react';
import { fetchCountryByCode } from '../api/countries';
import type { CountryDetail } from '../types/country-detail';

export interface UseCountryDetailResult {
  country: CountryDetail | null;
  loading: boolean;
  error: string | null;
  retry: () => void;
}

export function useCountryDetail(code: string | undefined): UseCountryDetailResult {
  const [country, setCountry] = useState<CountryDetail | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState<number>(0);

  const retry = useCallback(() => {
    setReloadTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let isCancelled = false;

    async function loadDetail() {
      if (!code || code.trim() === '') {
        setCountry(null);
        setError('No se especificó un código de país válido en la URL.');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const detail = await fetchCountryByCode(code);
        if (!isCancelled) {
          setCountry(detail);
        }
      } catch (err) {
        if (!isCancelled) {
          setCountry(null);
          setError(
            err instanceof Error
              ? err.message
              : 'No fue posible cargar la información del país.',
          );
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    }

    void loadDetail();

    return () => {
      isCancelled = true;
    };
  }, [code, reloadTick]);

  return { country, loading, error, retry };
}