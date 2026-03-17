import { useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePokemon } from '../hooks/usePokemon';
import { useFavourites } from '../context/FavouritesContext';

export default function DetailPage() {
  const { name } = useParams<{ name: string }>();
  const { pokemon, loading, error } = usePokemon({ name: name! });
  const { addFavourite, removeFavourite, isFavourited } = useFavourites();

  const handleToggleFavourite = useCallback(() => {
    if (!pokemon) return;
    const isFav = isFavourited(pokemon.name);
    if (isFav) {
      removeFavourite(pokemon.name);
    } else {
      addFavourite({
        name: pokemon.name,
        sprite: pokemon.sprites.front_default || '',
      });
    }
  }, [pokemon, addFavourite, removeFavourite, isFavourited]);

  if (loading) return <p className="status">Loading...</p>;
  if (error) return <p className="status error">{error}</p>;
  if (!pokemon) return null;

  const favourited = isFavourited(pokemon.name);
  const heightInMeters = (pokemon.height / 10).toFixed(1);
  const weightInKg = (pokemon.weight / 10).toFixed(1);

  return (
    <div className="page">
      <Link to="/" className="back-link">← Back to list</Link>

      <div className="pokemon-detail">
        <h1>{pokemon.name}</h1>
        <img
          src={pokemon.sprites.front_default || '/placeholder-pokemon.png'}
          alt={pokemon.name}
          className="detail-sprite"
        />

        <div className="detail-meta">
          <span>📏 Height: {heightInMeters} m</span>
          <span>⚖️ Weight: {weightInKg} kg</span>
        </div>

        <button
          className={`favourite-btn ${favourited ? 'active' : ''}`}
          onClick={handleToggleFavourite}
        >
          {favourited ? '❤️ Favourited' : '🤍 Add to favourites'}
        </button>

        <section className="types">
          <h2>Types</h2>
          {pokemon.types.length === 0 ? (
            <p>No types</p>
          ) : (
            <ul>
              {pokemon.types.map((typeInfo, index) => (
                <li key={index}>{typeInfo.type.name}</li>
              ))}
            </ul>
          )}
        </section>

        <section className="stats">
          <h2>Base stats</h2>
          {pokemon.stats.length === 0 ? (
            <p>No stats</p>
          ) : (
            <ul>
              {pokemon.stats.map((statInfo, index) => (
                <li key={index}>
                  {statInfo.stat.name}: {statInfo.base_stat}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
