import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToTeam } from "../store/slices/teamSlice";
import { useToast } from "../contexts/ToastContext";
import styles from "./AddToTeamModal.module.css";

function AddToTeamModal({ pokemon, isOpen, onClose }) {
  const [nickname, setNickname] = useState("");
  const dispatch = useDispatch();
  const toast = useToast();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(addToTeam({ pokemon, nickname }));
    if (addToTeam.fulfilled.match(result)) {
      toast.success(`Đã thêm ${nickname || pokemon.name} vào đội!`);
      setNickname("");
      onClose();
    } else {
      toast.warning(result.payload || "Không thể thêm Pokemon vào đội");
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2>Thêm {pokemon.name} vào đội</h2>
        <img src={pokemon.image} alt={pokemon.name} className={styles.image} />
        <form onSubmit={handleSubmit} className={styles.form}>
          <label htmlFor="nickname">Nickname (tùy chọn):</label>
          <input
            type="text"
            id="nickname"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder={pokemon.name}
          />
          <div className={styles.buttons}>
            <button type="submit">Thêm vào đội</button>
            <button type="button" onClick={onClose}>
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddToTeamModal;
