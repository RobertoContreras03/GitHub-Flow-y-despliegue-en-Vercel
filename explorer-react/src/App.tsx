import { lazy, Suspense } from 'react';
import type { JSX } from 'react';
import { Routes, Route } from 'react-router-dom';
import { SiteHeader } from './components/organisms/SiteHeader';

const HomePage = lazy(() => import('./components/pages/HomePage'));
const CountryDetailPage = lazy(() => import('./components/pages/CountryDetailPage'));

function RouteFallback(): JSX.Element {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex max-w-6xl flex-col items-center justify-center py-24 text-slate-600 dark:text-slate-400"
    >
      <svg
        className="mb-3 h-9 w-9 animate-spin text-blue-600"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
      <p className="text-base font-medium">Cargando vista...</p>
    </div>
  );
}

export default function App(): JSX.Element {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-slate-100 px-4 py-10 dark:bg-slate-950">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/country/:code" element={<CountryDetailPage />} />
          </Routes>
        </Suspense>
      </main>
    </>
  );
}