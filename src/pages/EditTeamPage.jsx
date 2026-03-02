import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTeam, updateNickname } from "../store/slices/teamSlice";
import { useToast } from "../contexts/ToastContext";
import styles from "./EditTeamPage.module.css";

export default function EditTeamPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { team, loading } = useSelector((state) => state.team);
  const [pokemon, setPokemon] = useState(null);
  const [nickname, setNickname] = useState("");
  const toast = useToast();

  useEffect(() => {
    if (team.length === 0) {
      dispatch(fetchTeam());
    }
  }, [dispatch, team.length]);

  useEffect(() => {
    if (!loading && team.length > 0) {
      const foundPokemon = team.find((p) => p.id === parseInt(id));
      if (foundPokemon) {
        setPokemon(foundPokemon);
        setNickname(foundPokemon.nickname);
      } else {
        navigate("/my-team");
      }
    }
  }, [id, team, loading, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nickname.trim()) {
      alert("Nickname không được để trống");
      return;
    }

    const result = await dispatch(
      updateNickname({ id: parseInt(id), newNickname: nickname.trim() }),
    );
    if (updateNickname.fulfilled.match(result)) {
      toast.success("Đã cập nhật nickname thành công!");
      navigate("/my-team");
    } else {
      toast.error("Không thể cập nhật nickname");
    }
  };

  const handleCancel = () => {
    navigate("/my-team");
  };

  if (loading) {
    return <div className={styles.loading}>Đang tải...</div>;
  }

  if (!pokemon) {
    return <div className={styles.error}>Pokemon không tồn tại</div>;
  }

  return (
    <div className={styles.container}>
      <h1>Chỉnh sửa Pokemon</h1>

      <div className={styles.card}>
        <img src={pokemon.image} alt={pokemon.name} className={styles.image} />
        <h2 className={styles.pokemonName}>{pokemon.name}</h2>
        <div className={styles.types}>
          {pokemon.types.map((type, index) => (
            <span key={index} className={styles.type}>
              {type}
            </span>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="nickname">Biệt danh:</label>
          <input
            type="text"
            id="nickname"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="Nhập biệt danh"
          />
        </div>

        <div className={styles.formActions}>
          <button type="submit" className={styles.saveButton}>
            Lưu thay đổi
          </button>
          <button
            type="button"
            onClick={handleCancel}
            className={styles.cancelButton}
          >
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
}
