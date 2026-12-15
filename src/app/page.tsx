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

      <div className="grid">
        {pokemons.map((pokemon) => {
          const id = pokemon.url.split("/")[6];
          return (
            <div className="card" key={id}>
              <span className="number">#{id}</span>
              <img
                src={
                  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/" +
                  id +
                  ".png"
                }
                alt={pokemon.name}
              />
              <h2>{pokemon.name}</h2>
            </div>
          );
        })}
      </div>
    </main>
  );
}