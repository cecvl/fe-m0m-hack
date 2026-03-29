import { Navigate, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import BuyerListingsPage from './pages/BuyerListingsPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/buyer/listings" element={<BuyerListingsPage />} />
      <Route path="*" element={<Navigate to="/buyer/listings" replace />} />
    </Routes>
  );
}

export default App;
