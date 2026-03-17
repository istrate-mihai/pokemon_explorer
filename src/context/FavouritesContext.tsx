import { createContext, useContext, useReducer, useCallback } from 'react';
import type { ReactNode } from 'react';

type FavouritePokemon = {
  name: string;
  sprite: string;
};

type State = {
  favourites: FavouritePokemon[];
};

type Action =
  | { type: 'ADD'; payload: FavouritePokemon }   
  | { type: 'REMOVE'; payload: string };         

function favouritesReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD':
      return {
        favourites: [action.payload, ...state.favourites]
      };

    case 'REMOVE':
      return {
        favourites: state.favourites.filter(f => f.name !== action.payload)
      };

    default:
      return state;
  }
}

type FavouritesContextType = {
  favourites: FavouritePokemon[];
  addFavourite: (pokemon: FavouritePokemon) => void;
  removeFavourite: (name: string) => void;
  isFavourited: (name: string) => boolean;  
};

const FavouritesContext = createContext<FavouritesContextType | undefined>(undefined);

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(favouritesReducer, { favourites: [] });

  const addFavourite = useCallback(
    (pokemon: FavouritePokemon) => dispatch({ type: 'ADD', payload: pokemon }),
    [dispatch]
  );

  const removeFavourite = useCallback(
    (name: string) => dispatch({ type: 'REMOVE', payload: name }),
    [dispatch]
  );

  const isFavourited = useCallback(
    (name: string) => state.favourites.some(f => f.name === name),
    [state.favourites] 
  );

  const value: FavouritesContextType = {
    favourites: state.favourites,
    addFavourite,
    removeFavourite,
    isFavourited,
  };

  return (
    <FavouritesContext.Provider value={value}>
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  const context = useContext(FavouritesContext);
  if (context === undefined) {
    throw new Error('useFavourites must be used within a FavouritesProvider');
  }
  return context;
}
