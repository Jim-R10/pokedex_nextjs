import PokemonList from "./PokemonList";

type Pokemon = {
  name: string;
  url: string;
};

export default async function Home() {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
  const data = await response.json();
  const pokemons: Pokemon[] = data.results;

  return (
    <main className="container">
      <h1>Pokédex</h1>

      <PokemonList pokemons={pokemons} />
    </main>
  );
}