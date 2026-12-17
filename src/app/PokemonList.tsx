"use client";

import { useState } from "react";
import Link from "next/link";

type Pokemon = {
  name: string;
  url: string;
};

type Props = {
  pokemons: Pokemon[];
};

export default function PokemonList({ pokemons }: Props) {
  const [search, setSearch] = useState("");

  const filteredPokemons = pokemons.filter((pokemon) =>
    pokemon.name.includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        className="search"
        type="text"
        placeholder="Rechercher un pokémon..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid">
        {filteredPokemons.map((pokemon) => {
          const id = pokemon.url.split("/")[6];
          return (
            <Link href={"/pokemon/" + id} className="card" key={id}>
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
            </Link>
          );
        })}
      </div>

      {filteredPokemons.length === 0 && (
        <p className="message">Aucun pokémon trouvé.</p>
      )}
    </div>
  );
}