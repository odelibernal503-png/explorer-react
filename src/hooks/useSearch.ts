import { useCallback, useMemo, useState } from 'react';
import type { Country } from '../types/country';
import { filterCountries } from '../utils/filter';

export interface UseSearchResult {
  query: string;
  region: string;
  filteredCountries: Country[];
  setQuery: (value: string) => void;
  setRegion: (value: string) => void;
  resetFilters: () => void;
}

export function useSearch(countries: Country[]): UseSearchResult {
  const [query, setQuery] = useState<string>('');
  const [region, setRegion] = useState<string>('');

  const resetFilters = useCallback((): void => {
    setQuery('');
    setRegion('');
  }, []);

  const filteredCountries: Country[] = useMemo(
    (): Country[] => filterCountries(countries, query, region),
    [countries, query, region],
  );

  return {
    query,
    region,
    filteredCountries,
    setQuery,
    setRegion,
    resetFilters,
  };
}