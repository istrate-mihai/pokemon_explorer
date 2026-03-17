import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FavouritesProvider } from './context/FavouritesContext';
import ListPage from './pages/ListPage';
import DetailPage from './pages/DetailPage';
import FavouritesPage from './pages/FavouritesPage';
import Navbar from './components/Navbar';

export default function App() {
  return (
    <BrowserRouter>
      <FavouritesProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<ListPage />} />
          <Route path="/pokemon/:name" element={<DetailPage />}  />
          <Route path="/favourites" element={<FavouritesPage />} />
        </Routes>
      </FavouritesProvider>
    </BrowserRouter>
  );
}
