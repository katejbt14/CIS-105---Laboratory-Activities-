import Link from 'next/link';

interface PageProps {
  params: Promise<{ name: string }>;
}

async function getPokemonDetail(name: string) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

  if (!res.ok) return null;

  return res.json();
}

export default async function PokemonPage({ params }: PageProps) {
  const resolvedParams = await params;
  const pokemon = await getPokemonDetail(resolvedParams.name);

  if (!pokemon) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-slate-400">
        <p className="mb-4">Pokémon not found.</p>

        <Link
          href="/"
          className="text-blue-400 hover:underline"
        >
          Go Back
        </Link>
      </div>
    );
  }

  const artwork =
    pokemon.sprites.other['official-artwork'].front_default;

  return (
    <main className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
      
      <div className="bg-linear-to-r from-slate-900 to-blue-950 border border-slate-700 rounded-2xl shadow-lg p-8 max-w-sm w-full text-center">
        
        <div className="text-left mb-4">
          <Link
            href="/"
            className="text-blue-400 text-sm hover:underline"
          >
            ← Back
          </Link>
        </div>

        <p className="text-slate-400 text-sm">
          #{pokemon.id.toString().padStart(3, '0')}
        </p>

        <img
          src={artwork}
          alt={pokemon.name}
          className="w-40 h-40 mx-auto"
        />

        <h1 className="text-3xl font-bold capitalize text-white mb-6">
          {pokemon.name}
        </h1>

        <div className="space-y-3 text-left">
          
          <div className="flex justify-between bg-slate-800 p-3 rounded-lg">
            <span className="text-slate-300">
              Height
            </span>

            <span className="font-semibold text-white">
              {pokemon.height / 10} m
            </span>
          </div>

          <div className="flex justify-between bg-slate-800 p-3 rounded-lg">
            <span className="text-slate-300">
              Weight
            </span>

            <span className="font-semibold text-white">
              {pokemon.weight / 10} kg
            </span>
          </div>

        </div>
      </div>
    </main>
  );
}