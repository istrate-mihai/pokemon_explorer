import { Link } from 'react-router-dom';
import { useFavourites } from '../context/FavouritesContext';

export default function Navbar() {
    const { favourites } = useFavourites();

    return (
        <nav className="navbar">
            <Link to="/" className="nav-brand">Pokemon News</Link>
            <Link to="/favourites" className="nav-link">
            🔖 Favourites {favourites.length > 0 && (
                <span className="badge">{favourites.length}</span>
            )}
            </Link>
        </nav>
    );
}
