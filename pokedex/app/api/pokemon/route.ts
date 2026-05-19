import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const search = searchParams.get('search')?.toLowerCase() || '';

  try {
    const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=15');
    const data = await res.json();

    let pokemonList = data.results.map((pokemon: any, index: number) => {
      const id = index + 1;
      return {
        id,
        name: pokemon.name,
        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
      };
    });

    if (search) {
      pokemonList = pokemonList.filter((p: any) => p.name.includes(search));
    }

    return NextResponse.json(pokemonList);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}