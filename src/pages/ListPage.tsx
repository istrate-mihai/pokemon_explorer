import { useState, useCallback, useMemo } from 'react';
import { usePokemonList } from '../hooks/usePokemonList';
import { useFavourites } from '../context/FavouritesContext';
import PokemonCard from '../components/PokemonCard';

export default function ListPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const { pokemonList, loading, error } = usePokemonList();
  const { addFavourite, removeFavourite, isFavourited } = useFavourites();

  const handleToggleFavourite = useCallback(
    (name: string, sprite: string, isCurrentlyFavourited: boolean) => {
      if (isCurrentlyFavourited) {
        removeFavourite(name);
      } else {
        addFavourite({ name, sprite });
      }
    },
    [addFavourite, removeFavourite]
  );

  const filteredList = useMemo(() => {
    return pokemonList.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [pokemonList, searchTerm]);

  if (loading) return <p className="status">Loading Pokémon...</p>;
  if (error) return <p className="status error">{error}</p>;

  return (
    <div className="page">
      <h1>Pokémon List</h1>

      <input
        type="text"
        placeholder="Search by name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      {filteredList.length === 0 ? (
        <p>No Pokémon match your search.</p>
      ) : (
        <div className="pokemon-list">
          {filteredList.map((pokemon) => {
            const id = pokemon.url.split('/').filter(Boolean).pop();
            const sprite = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
            const isFav = isFavourited(pokemon.name);

            return (
              <PokemonCard
                key={pokemon.name}
                name={pokemon.name}
                sprite={sprite}
                isFavourited={isFav}
                onToggleFavourite={handleToggleFavourite}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
