import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PartnerPage from './pages/partners/PartnerPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/partners/:slug" element={<PartnerPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
