import { useNavigate } from "react-router-dom";
import { useTeam } from "../contexts/TeamContext";
import styles from "./MyTeamPage.module.css";

export default function MyTeamPage() {
  const navigate = useNavigate();
  const { team, loading, removeFromTeam } = useTeam();

  const handleEditClick = (id) => {
    navigate(`/edit-team/${id}`);
  };

  const handleDelete = async (id) => {
    if (confirm("Bạn có chắc muốn xóa Pokemon này khỏi đội?")) {
      await removeFromTeam(id);
    }
  };

  if (loading) {
    return <div className={styles.loading}>Đang tải...</div>;
  }

  return (
    <div className={styles.container}>
      <h1>Đội của tôi</h1>
      <p className={styles.count}>{team.length} Pokemon</p>

      {team.length === 0 ? (
        <div className={styles.empty}>
          <p>Đội của bạn đang trống!</p>
          <p>Hãy thêm Pokemon từ trang chủ hoặc trang chi tiết.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {team.map((pokemon) => (
            <div key={pokemon.id} className={styles.card}>
              <img
                src={pokemon.image}
                alt={pokemon.name}
                className={styles.image}
              />
              <h3 className={styles.nickname}>{pokemon.nickname}</h3>
              <p className={styles.name}>({pokemon.name})</p>
              <div className={styles.types}>
                {pokemon.types.map((type, index) => (
                  <span key={index} className={styles.type}>
                    {type}
                  </span>
                ))}
              </div>
              <div className={styles.actions}>
                <button
                  onClick={() => handleEditClick(pokemon.id)}
                  className={styles.editButton}
                >
                  Sửa
                </button>
                <button
                  onClick={() => handleDelete(pokemon.id)}
                  className={styles.deleteButton}
                >
                  Xóa
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
