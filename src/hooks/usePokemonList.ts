import { useState, useEffect } from 'react';
import type { PokemonListItem, PokemonListResponse } from '../types/pokemon';

export function usePokemonList() {
    const [pokemonList, setPokemonList] = useState<PokemonListItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const abortController = new AbortController();
        const signal = abortController.signal;

        const fetchPokemonList = async () => {
            setLoading(true);
            setError(null);
            try {
                const url = 'https://pokeapi.co/api/v2/pokemon?limit=50';
                const response = await fetch(url, { signal });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data: PokemonListResponse = await response.json();
                setPokemonList(data.results);
            } catch (err) {
                if (err instanceof DOMException && err.name === 'AbortError') {
                    return;
                }
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError('An unknown error occurred');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchPokemonList();

        return () => abortController.abort();
    }, []);

    return { pokemonList, loading, error };
}
