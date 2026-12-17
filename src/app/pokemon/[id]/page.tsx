"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

type PokemonDetail = {
  id: number;
  name: string;
  image: string;
  types: string[];
  height: number;
  weight: number;
  description: string;
};

export default function PokemonPage() {
  const params = useParams();
  const [pokemon, setPokemon] = useState<PokemonDetail | null>(null);

  useEffect(() => {
    async function getPokemon() {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon/" + params.id);
      const data = await response.json();

      const speciesResponse = await fetch(
        "https://pokeapi.co/api/v2/pokemon-species/" + params.id
      );
      const species = await speciesResponse.json();

      let description = "Pas de description en français.";
      for (const entry of species.flavor_text_entries) {
        if (entry.language.name === "fr") {
          description = entry.flavor_text;
          break;
        }
      }

      const types = [];
      for (const t of data.types) {
        types.push(t.type.name);
      }

      setPokemon({
        id: data.id,
        name: data.name,
        image: data.sprites.other["official-artwork"].front_default,
        types: types,
        height: data.height / 10,
        weight: data.weight / 10,
        description: description,
      });
    }

    getPokemon();
  }, [params.id]);

  if (!pokemon) {
    return <p className="message">Chargement...</p>;
  }

  return (
    <main className="container">
      <Link href="/" className="back">
        ← Retour
      </Link>

      <div className="detail">
        <img src={pokemon.image} alt={pokemon.name} />
        <h1>
          #{pokemon.id} {pokemon.name}
        </h1>

        <div className="types">
          {pokemon.types.map((type) => (
            <span className={"type " + type} key={type}>
              {type}
            </span>
          ))}
        </div>

        <p className="description">{pokemon.description}</p>

        <p>Taille : {pokemon.height} m</p>
        <p>Poids : {pokemon.weight} kg</p>
      </div>
    </main>
  );
}