import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useTeam } from "../contexts/TeamContext";
import AddToTeamModal from "../components/AddToTeamModal";
import styles from "./PokemonDetailPage.module.css";

export default function PokemonDetailPage() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { isInTeam } = useTeam();

  useEffect(() => {
    fetchPokemonDetail();
  }, [name]);

  const fetchPokemonDetail = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      if (!response.ok) throw new Error("Pokemon not found");

      const data = await response.json();
      setPokemon({
        id: data.id,
        name: data.name,
        image: data.sprites.front_default,
        types: data.types.map((item) => item.type.name),
        stats: data.stats,
        abilities: data.abilities,
        height: data.height,
        weight: data.weight,
      });
      setLoading(false);
    } catch (err) {
      setError("Không thể tải thông tin Pokemon");
      console.error("Error fetching Pokemon detail:", err);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className={styles.loading}>Đang tải...</div>;
  }

  if (error) {
    return <div className={styles.error}>{error}</div>;
  }

  if (!pokemon) {
    return <div className={styles.error}>Pokemon không tồn tại</div>;
  }

  const alreadyInTeam = isInTeam(pokemon.id);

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
                {ability.ability.name}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.section}>
          <h2>Base Stats</h2>
          <div className={styles.stats}>
            {pokemon.stats.map((stat, index) => (
              <div key={index} className={styles.stat}>
                <span className={styles.statName}>{stat.stat.name}</span>
                <div className={styles.statBar}>
                  <div
                    className={styles.statValue}
                    style={{ width: `${(stat.base_stat / 255) * 100}%` }}
                  >
                    {stat.base_stat}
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
