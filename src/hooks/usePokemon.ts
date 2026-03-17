import { useState, useEffect } from 'react';
import type { PokemonDetail } from '../types/pokemon';

type Props = {
    name: string;
}

export function usePokemon({ name }: Props) {
    const [pokemon, setPokemon] = useState<PokemonDetail | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError]     = useState<string | null>(null);

    useEffect(() => {
        setPokemon(null);
        setLoading(true);
        setError(null);

        const abortController = new AbortController();
        const signal          = abortController.signal;

        const fetchPokemon = async () => {
            try {
                const url      = `https://pokeapi.co/api/v2/pokemon/${name}`;
                const response = await fetch(url, { signal });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                setPokemon(data);
            }
            catch(err) {
                if (err instanceof DOMException && err.name === 'AbortError') {
                    return;
                }
                if (err instanceof Error) {
                    setError(err.message);
                }
                else {
                    setError("An unknown error occurred");
                }
            }
            finally {
                setLoading(false);
            }
        }

        fetchPokemon();

        return () => abortController.abort();
    }, [name]);

    return {
        pokemon,
        loading,
        error,
    }
}
