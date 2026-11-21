import { type JSX } from 'react';
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { CountryDetailPage } from './pages/CountryDetailPage';
import { resolveCountryRouteCode } from './utils/country-codes';

function AppRoutes(): JSX.Element {
  const navigate = useNavigate();

  const handleSelectCountry = (code: string): void => {
    const targetCode = resolveCountryRouteCode(code);
    navigate(`/country/${targetCode}`);
  };

  return (
    <Routes>
      <Route
        path="/"
        element={<HomePage onSelectCountry={handleSelectCountry} />}
      />
      <Route path="/country/:code" element={<CountryDetailPage />} />
    </Routes>
  );
}

export function App(): JSX.Element {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;