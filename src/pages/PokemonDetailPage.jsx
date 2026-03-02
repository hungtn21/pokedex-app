import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPokemonByName,
  clearSelectedPokemon,
} from "../store/slices/pokemonSlice";
import { selectIsInTeam } from "../store/slices/teamSlice";
import AddToTeamModal from "../components/AddToTeamModal";
import styles from "./PokemonDetailPage.module.css";

export default function PokemonDetailPage() {
  const { name } = useParams();
  const dispatch = useDispatch();
  const {
    selectedPokemon: pokemon,
    loading,
    error,
  } = useSelector((state) => state.pokemon);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchPokemonByName(name));
    return () => {
      dispatch(clearSelectedPokemon());
    };
  }, [name, dispatch]);

  const alreadyInTeam = useSelector(selectIsInTeam(pokemon?.id));

  if (loading) {
    return <div className={styles.loading}>Đang tải...</div>;
  }

  if (error) {
    return <div className={styles.error}>{error}</div>;
  }

  if (!pokemon) {
    return <div className={styles.error}>Pokemon không tồn tại</div>;
  }

  const modalPokemon = {
    id: pokemon.id,
    name: pokemon.name,
    image: pokemon.image,
    types: pokemon.types,
  };

  return (
    <>
      <div className={styles.container}>
        <div className={styles.header}>
          <img
            src={pokemon.image}
            alt={pokemon.name}
            className={styles.image}
          />
          <div className={styles.info}>
            <h1 className={styles.name}>{pokemon.name}</h1>
            <div className={styles.types}>
              {pokemon.types.map((type, index) => (
                <span key={index} className={styles.type}>
                  {type}
                </span>
              ))}
            </div>
            <div className={styles.physical}>
              <span>Chiều cao: {pokemon.height / 10}m</span>
              <span>Cân nặng: {pokemon.weight / 10}kg</span>
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <h2>Abilities</h2>
          <div className={styles.abilities}>
            {pokemon.abilities.map((ability, index) => (
              <span key={index} className={styles.ability}>
                {ability}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.section}>
          <h2>Base Stats</h2>
          <div className={styles.stats}>
            {pokemon.stats.map((stat, index) => (
              <div key={index} className={styles.stat}>
                <span className={styles.statName}>{stat.name}</span>
                <div className={styles.statBar}>
                  <div
                    className={styles.statValue}
                    style={{ width: `${(stat.value / 255) * 100}%` }}
                  >
                    {stat.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className={styles.addButton}
          disabled={alreadyInTeam}
        >
          {alreadyInTeam ? "Đã có trong đội" : "Thêm vào đội"}
        </button>
      </div>

      <AddToTeamModal
        pokemon={modalPokemon}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
