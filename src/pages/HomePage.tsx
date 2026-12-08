import { useCallback, type JSX } from 'react';
import { useCountries } from '../hooks/useCountries';
import { useSearch } from '../hooks/useSearch';
import { Header } from '../components/organisms/Header';
import { SearchBar } from '../components/organisms/SearchBar';
import { RegionFilter } from '../components/organisms/RegionFilter';
import { CountryGrid } from '../components/organisms/CountryGrid';

export interface HomePageProps {
  onSelectCountry: (code: string) => void;
}

export function HomePage({ onSelectCountry }: HomePageProps): JSX.Element {
  const { countries, loading, error, retry } = useCountries();
  const {
    query,
    region,
    filteredCountries,
    setQuery,
    setRegion,
    resetFilters,
  } = useSearch(countries);

  const hasActiveFilters: boolean = query !== '' || region !== '';

  const handleSelect = useCallback(
    (code: string): void => {
      const normalizedCode: string = code.trim().toUpperCase();

      if (!normalizedCode) {
        return;
      }

      onSelectCountry(normalizedCode);
    },
    [onSelectCountry],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#fdf2f2] font-sans text-neutral-900 dark:bg-slate-900 dark:text-white">
      <Header>
        <h1 className="text-base font-bold">Where in the world?</h1>
      </Header>

      <main className="flex-1 py-8 pb-12">
        <div className="container mx-auto px-4 md:px-8">
          <section className="mb-12">
            <h2 className="text-2xl font-bold">Explora países del mundo</h2>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              Busca un país o filtra por región para consultar su información
            </p>

            {/* Contenedor equilibrado que abarca todo el ancho */}
            <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="w-full md:flex-1 md:mr-6">
                <SearchBar value={query} onChange={setQuery} />
              </div>
              <div className="w-full md:w-72">
                <RegionFilter value={region} onChange={setRegion} />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-sm text-neutral-600 dark:text-neutral-400">
              <span>
                Resultados encontrados: {filteredCountries.length} país(es)
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-medium text-orange-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-800 dark:text-orange-400 dark:focus-visible:outline-orange-400"
                >
                  Limpiar filtros
                </button>
              )}
            </div>
          </section>

          <section id="paises-recomendados">
            <h2 className="mb-6 text-xl font-bold">Países recomendados</h2>

            {loading && (
              <p className="py-12 text-center text-sm text-neutral-600 dark:text-neutral-400">
                Cargando países...
              </p>
            )}

            {!loading && error && (
              <div className="rounded-xl border border-red-200 bg-white p-10 text-center dark:border-red-900/50 dark:bg-slate-800">
                <p className="text-sm font-medium text-red-600 dark:text-red-400">
                  {error}
                </p>
                <button
                  type="button"
                  onClick={retry}
                  className="mt-4 rounded-lg bg-orange-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-800"
                >
                  Reintentar
                </button>
              </div>
            )}

            {!loading && !error && filteredCountries.length > 0 && (
              <CountryGrid
                countries={filteredCountries}
                onSelect={handleSelect}
              />
            )}

            {!loading && !error && filteredCountries.length === 0 && (
              <div className="rounded-xl border border-dashed border-neutral-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-800">
                <p className="text-lg font-medium text-neutral-700 dark:text-neutral-300">
                  Mensaje sin coincidencias
                </p>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                  La muestra no contiene países que cumplan con los criterios de búsqueda seleccionados.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 rounded-lg bg-orange-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-800"
                >
                  Restablecer filtros
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      <footer
        id="acerca-de"
        className="w-full border-t border-neutral-200 bg-white px-6 py-4 text-xs text-neutral-600 dark:border-slate-800 dark:bg-slate-950 dark:text-neutral-400"
      >
        <div className="container mx-auto flex flex-col items-center justify-between gap-2 px-4 sm:flex-row md:px-8">
          <div>
            <p className="font-semibold text-neutral-800 dark:text-neutral-200">
              Explorer App
            </p>
            <p>© 2026 Explorer App. Data provided by Rest Countries</p>
          </div>
          <div className="flex items-center gap-2">
            <span>Documentation</span>
            <span>·</span>
            <span>Source Code</span>
            <span>·</span>
            <span>Privacy</span>
          </div>
        </div>
      </footer>
    </div>
  );
}