import { useState, useEffect } from "react";
import PokemonCard from "../components/PokemonCard";
import SearchFilter from "../components/SearchFilter";
import styles from "../App.module.css";

export default function HomePage() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("");

  useEffect(() => {
    fetchPokemons();
  }, []);

  const fetchPokemons = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=20&offset=0",
      );
      const data = await response.json();

      const pokemonDetails = await Promise.all(
        data.results.map(async (pokemon) => {
          const url = "https://pokeapi.co/api/v2/pokemon/" + pokemon.name;
          const detailResponse = await fetch(url);
          const detail = await detailResponse.json();
          return {
            id: detail.id,
            name: detail.name,
            image: detail.sprites.front_default,
            types: detail.types.map((item) => item.type.name),
          };
        }),
      );

      setPokemons(pokemonDetails);
      setLoading(false);
    } catch (err) {
      setError("Failed to load Pokemon. Please try again later.");
      console.error("Error fetching Pokemon:", err);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.loadingSpinner}></div>
        <p>Loading Pokemon...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.error}>
        <p>{error}</p>
        <button onClick={fetchPokemons} className={styles.retryButton}>
          Try Again
        </button>
      </div>
    );
  }

  const filteredPokemons = pokemons.filter((pokemon) => {
    const matchesSearch = pokemon.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesType =
      !filterType || pokemon.types.includes(filterType.toLowerCase());
    return matchesSearch && matchesType;
  });

  return (
    <div>
      <SearchFilter onSearch={setSearchTerm} onFilterType={setFilterType} />

      {filteredPokemons.length > 0 ? (
        <>
          <p className={styles.resultCount}>
            Tìm thấy {filteredPokemons.length} Pokémon
          </p>
          <div className={styles.pokemonGrid}>
            {filteredPokemons.map((pokemon) => (
              <PokemonCard
                key={pokemon.id}
                pokemonId={pokemon.id}
                name={pokemon.name}
                image={pokemon.image}
                types={pokemon.types}
              />
            ))}
          </div>
        </>
      ) : (
        <div className={styles.noResults}>
          <p>Không tìm thấy Pokémon nào phù hợp</p>
          <p className={styles.noResultsHint}>
            Thử tìm kiếm với từ khóa khác hoặc thay đổi bộ lọc
          </p>
        </div>
      )}
    </div>
  );
}
