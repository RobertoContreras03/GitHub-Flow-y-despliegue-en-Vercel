import { useEffect, useMemo, useState } from 'react';
import type { Country } from '../assets/types/country';
import { filterCountries } from '../data/utils/filter';

const INITIAL_VISIBLE_COUNTRIES = 12;

export interface UseSearchReturn {
  query: string;
  region: string;
  regions: string[];
  filteredCountries: Country[];
  setQuery: (query: string) => void;
  setRegion: (region: string) => void;
  handleClearFilters: () => void;
}

export function useSearch(countries: Country[]): UseSearchReturn {
  const [query, setQuery] = useState<string>('');
  const [debouncedQuery, setDebouncedQuery] = useState<string>('');
  const [region, setRegion] = useState<string>('');

 
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);

    return () => {
      window.clearTimeout(timer);
    };
  }, [query]);

 
  const regions: string[] = useMemo((): string[] => {
    return Array.from(new Set(countries.map((country) => country.region)))
      .filter((item) => item?.trim().length > 0)
      .sort();
  }, [countries]);

  
  const filteredCountries: Country[] = useMemo((): Country[] => {
    const filtered: Country[] = filterCountries(countries, debouncedQuery, region);
    const hasFilters: boolean = debouncedQuery.trim() !== '' || region !== '';

    return hasFilters ? filtered : filtered.slice(0, INITIAL_VISIBLE_COUNTRIES);
  }, [countries, debouncedQuery, region]);

  const handleClearFilters = (): void => {
    setQuery('');
    setDebouncedQuery('');
    setRegion('');
  };

  return {
    query,
    region,
    regions,
    filteredCountries,
    setQuery,
    setRegion,
    handleClearFilters,
  };
}