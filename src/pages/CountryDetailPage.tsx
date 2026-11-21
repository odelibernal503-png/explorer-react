import { Link, useNavigate, useParams } from 'react-router-dom';
import { useCountryDetail } from '../hooks/useCountryDetail';
import { resolveCountryRouteCode } from '../utils/country-codes';

interface CountryDetailRouteParams extends Record<string, string | undefined> {
  code: string;
}

export function CountryDetailPage() {
  const { code } = useParams<CountryDetailRouteParams>();
  const navigate = useNavigate();
  const { country, loading, error, retry } = useCountryDetail(code);

  const flagSrc =
    country?.flag.url_svg ||
    country?.flag.url ||
    '/placeholder.png';

  const commonName = country?.names.common || 'País sin nombre';
  const capitalsList = country?.capital ?? [];
  const bordersList = country?.borders ?? [];
  const languagesList = country?.languages ?? [];
  const currenciesList = country?.currencies ?? [];
  const tldsList = country?.tlds ?? [];

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 dark:bg-slate-950 text-neutral-900 dark:text-white">
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-8 inline-flex items-center gap-2 px-5 py-2.5 rounded bg-orange-500 hover:bg-orange-600 text-white font-medium transition cursor-pointer"
        >
          ← Atrás
        </button>

        {loading && (
          <p className="py-12 text-center text-sm sm:text-base opacity-80">
            Cargando detalle del país...
          </p>
        )}

        {!loading && error && (
          <div className="py-12 text-center space-y-4">
            <p className="text-sm sm:text-base text-red-600 dark:text-red-400">
              {error}
            </p>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={retry}
                className="px-4 py-2 rounded bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition"
              >
                Reintentar
              </button>
              <Link
                to="/"
                className="px-4 py-2 rounded border border-neutral-300 dark:border-slate-700 text-sm font-medium"
              >
                Volver al inicio
              </Link>
            </div>
          </div>
        )}

        {!loading && !error && country && (
          <article className="flex flex-col md:flex-row items-start md:items-center gap-10">
            <div className="w-full md:w-1/2">
              <img
                src={flagSrc}
                alt={country.flag.description || `Bandera de ${commonName}`}
                className="w-full max-h-80 object-cover rounded-md shadow"
              />
            </div>

            <div className="w-full md:w-1/2 space-y-4">
              <h1 className="text-2xl sm:text-3xl font-bold">{commonName}</h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                <p>
                  <span className="font-semibold">Población:</span>{' '}
                  {country.population.toLocaleString('es-ES')}
                </p>
                <p>
                  <span className="font-semibold">Región:</span>{' '}
                  {country.region || 'No disponible'}
                </p>
                <p>
                  <span className="font-semibold">Subregión:</span>{' '}
                  {country.subregion || 'No disponible'}
                </p>
                <p>
                  <span className="font-semibold">Capital:</span>{' '}
                  {capitalsList.length > 0
                    ? capitalsList.join(', ')
                    : 'No disponible'}
                </p>
                <p>
                  <span className="font-semibold">Dominio (TLD):</span>{' '}
                  {tldsList.length > 0 ? tldsList.join(', ') : 'No disponible'}
                </p>
                <p>
                  <span className="font-semibold">Monedas:</span>{' '}
                  {currenciesList.length > 0
                    ? currenciesList
                        .map((c) =>
                          c.symbol ? `${c.name} (${c.symbol})` : c.name,
                        )
                        .join(', ')
                    : 'No disponible'}
                </p>
                <p className="sm:col-span-2">
                  <span className="font-semibold">Idiomas:</span>{' '}
                  {languagesList.length > 0
                    ? languagesList.map((lang) => lang.name).join(', ')
                    : 'No disponible'}
                </p>
              </div>

              <div className="pt-4">
                <h2 className="text-sm font-semibold mb-2">
                  Países fronterizos:
                </h2>
                {bordersList.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {bordersList.map((borderCode) => {
                      const targetCode = resolveCountryRouteCode(borderCode);
                      return (
                        <Link
                          key={borderCode}
                          to={`/country/${targetCode}`}
                          className="px-3 py-1 rounded bg-white text-neutral-900 border border-neutral-200 shadow-xs text-xs font-medium hover:bg-neutral-100 transition"
                        >
                          {borderCode}
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-sm opacity-75">
                    Este país no tiene fronteras terrestres registradas.
                  </p>
                )}
              </div>
            </div>
          </article>
        )}
      </main>

      <footer className="w-full bg-blue-900 text-white text-center py-4 text-xs sm:text-sm">
        Explorer App · React + TypeScript + Tailwind CSS v4
      </footer>
    </div>
  );
}