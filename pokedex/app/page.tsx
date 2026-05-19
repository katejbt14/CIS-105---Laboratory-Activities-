'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

interface Pokemon {
  id: number;
  name: string;
  image: string;
}

export default function Home() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPokemon = async () => {
      setLoading(true);

      try {
        const res = await fetch(`/api/pokemon?search=${search}`);
        const data = await res.json();
        setPokemon(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    const delay = setTimeout(() => {
      fetchPokemon();
    }, 300);

    return () => clearTimeout(delay);
  }, [search]);

  return (
    <main className="min-h-screen bg-slate-900 p-8">
      <div className="max-w-5xl mx-auto">
        
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white">
            Pokédex
          </h1>

          <p className="text-slate-400 mt-2">
            Search your favorite Pokémon
          </p>
        </header>

        <div className="flex justify-center mb-10">
          <input
            type="text"
            placeholder="Search Pokémon..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-md px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {loading ? (
          <p className="text-center text-slate-400">
            Loading...
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {pokemon.map((poke) => (
              <Link href={`/pokemon/${poke.name}`} key={poke.id}>
                <div className="bg-linear-to-r from-slate-900 to-blue-950 border border-slate-700 rounded-2xl p-4 text-center shadow-lg hover:scale-105 transition">
                  
                  <p className="text-sm text-slate-400">
                    #{poke.id.toString().padStart(3, '0')}
                  </p>

                  <img
                    src={poke.image}
                    alt={poke.name}
                    className="w-24 h-24 mx-auto"
                  />

                  <h2 className="capitalize font-semibold text-lg text-white">
                    {poke.name}
                  </h2>
                </div>
              </Link>
            ))}
          </div>
        )}

        {!loading && pokemon.length === 0 && (
          <p className="text-center text-slate-400 mt-10">
            No Pokémon found.
          </p>
        )}
      </div>
    </main>
  );
}