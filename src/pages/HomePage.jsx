import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPokemons,
  setSearchTerm,
  setFilterType,
  selectFilteredPokemons,
} from "../store/slices/pokemonSlice";
import PokemonCard from "../components/PokemonCard";
import SearchFilter from "../components/SearchFilter";
import styles from "../App.module.css";

export default function HomePage() {
  const dispatch = useDispatch();
  const filteredPokemons = useSelector(selectFilteredPokemons);
  const { loading, error } = useSelector((state) => state.pokemon);

  useEffect(() => {
    dispatch(fetchPokemons({ limit: 20, offset: 0 }));
  }, [dispatch]);

  const handleRetry = () => {
    dispatch(fetchPokemons({ limit: 20, offset: 0 }));
  };

  const handleSearch = (term) => {
    dispatch(setSearchTerm(term));
  };

  const handleFilterType = (type) => {
    dispatch(setFilterType(type));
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
        <button onClick={handleRetry} className={styles.retryButton}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div>
      <SearchFilter onSearch={handleSearch} onFilterType={handleFilterType} />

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
