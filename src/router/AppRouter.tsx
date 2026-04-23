import { Navigate, Route, Routes } from 'react-router-dom';

import { HomePage } from '@/pages/HomePage';
import { TourPage } from '@/pages/TourPage';

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/tour" element={<TourPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
