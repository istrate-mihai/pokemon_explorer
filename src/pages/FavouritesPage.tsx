import { Link } from 'react-router-dom';
import { useCallback } from 'react';
import PokemonCard from '../components/PokemonCard';
import { useFavourites } from '../context/FavouritesContext';

export default function FavouritesPage() {
  const { favourites, removeFavourite } = useFavourites();

  const handleToggleFavourite = useCallback(
    (name: string, _sprite: string, _isFavourited: boolean) => {
      removeFavourite(name);
    },
    [removeFavourite]
  );

  return (
    <div className="page">
      <Link to="/" className="back-link">← Back to list</Link>
      <h1>Your Favourites</h1>

      {favourites.length === 0 ? (
        <p>No favourites yet. Go add some!</p>
      ) : (
        <div className="pokemon-list">
          {favourites.map((f) => (
            <PokemonCard
              key={f.name}
              name={f.name}
              sprite={f.sprite}
              isFavourited={true}
              onToggleFavourite={handleToggleFavourite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
