import { memo } from 'react';
import { Link } from 'react-router-dom';

type PokemonCardProps = {
  name: string;
  sprite: string;
  isFavourited: boolean;
  onToggleFavourite: (name: string, sprite: string, isFavourited: boolean) => void;
};

function PokemonCard({ name, sprite, isFavourited, onToggleFavourite }: PokemonCardProps) {
  const handleClick = () => onToggleFavourite(name, sprite, isFavourited);

  return (
    <div className="pokemon-card">
      <Link to={`/pokemon/${name}`}>
        <img src={sprite} alt={name} />
      </Link>
      <h3>{name}</h3>
      <button onClick={handleClick}>
        {isFavourited ? '❤️' : '🤍'}
      </button>
    </div>
  );
}

export default memo(PokemonCard);
