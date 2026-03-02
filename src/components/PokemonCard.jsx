import { Link } from "react-router-dom";
import { useState } from "react";
import { useSelector } from "react-redux";
import { selectIsInTeam } from "../store/slices/teamSlice";
import AddToTeamModal from "./AddToTeamModal";
import styles from "./PokemonCard.module.css";

export default function PokemonCard({ pokemonId, name, image, types }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const alreadyInTeam = useSelector(selectIsInTeam(pokemonId));

  const handleAddClick = (e) => {
    e.preventDefault();
    if (!alreadyInTeam) {
      setIsModalOpen(true);
    }
  };

  const modalPokemon = {
    id: pokemonId,
    name: name,
    image: image,
    types: types,
  };

  return (
    <>
      <Link to={`/pokemon/${name}`} className={styles.cardLink}>
        <div className={styles.card}>
          <div className={styles.imageContainer}>
            <img src={image} alt={name} className={styles.image} />
          </div>
          <h3 className={styles.name}>{name}</h3>
          <div className={styles.types}>
            {types.map((type, index) => (
              <span
                key={index}
                className={`${styles.typeBadge} ${styles[`type${type.charAt(0).toUpperCase() + type.slice(1)}`]}`}
              >
                {type}
              </span>
            ))}
          </div>
          <button
            onClick={handleAddClick}
            className={styles.addButton}
            disabled={alreadyInTeam}
          >
            {alreadyInTeam ? "Đã có trong đội" : "Thêm vào đội"}
          </button>
        </div>
      </Link>

      <AddToTeamModal
        pokemon={modalPokemon}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
