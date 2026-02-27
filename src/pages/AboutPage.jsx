import styles from "./AboutPage.module.css";

export default function AboutPage() {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Giới thiệu</h2>
      <p className={styles.description}>
        Đây là ứng dụng Pokédex được xây dựng bằng React + Vite.
        <br />
        Tích hợp với PokeAPI để hiển thị danh sách Pokemon.
      </p>
    </div>
  );
}
