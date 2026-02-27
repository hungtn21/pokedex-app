import { useState } from "react";
import styles from "./SearchFilter.module.css";

export default function SearchFilter({ onSearch, onFilterType }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("");

  // Danh sách các type phổ biến
  const pokemonTypes = [
    "normal",
    "fire",
    "water",
    "electric",
    "grass",
    "ice",
    "fighting",
    "poison",
    "ground",
    "flying",
    "psychic",
    "bug",
    "rock",
    "ghost",
    "dragon",
    "dark",
    "steel",
    "fairy",
  ];

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const handleTypeChange = (e) => {
    const value = e.target.value;
    setSelectedType(value);
    onFilterType(value);
  };

  const handleClear = () => {
    setSearchTerm("");
    setSelectedType("");
    onSearch("");
    onFilterType("");
  };

  return (
    <div className={styles.searchFilterContainer}>
      <div className={styles.searchBox}>
        <input
          type="text"
          placeholder="Tìm kiếm Pokémon theo tên..."
          value={searchTerm}
          onChange={handleSearchChange}
          className={styles.searchInput}
        />
        {searchTerm && (
          <button
            onClick={() => {
              setSearchTerm("");
              onSearch("");
            }}
            className={styles.clearButton}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      <div className={styles.filterBox}>
        <select
          value={selectedType}
          onChange={handleTypeChange}
          className={styles.filterSelect}
        >
          <option value="">Tất cả hệ</option>
          {pokemonTypes.map((type) => (
            <option key={type} value={type}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {(searchTerm || selectedType) && (
        <button onClick={handleClear} className={styles.clearAllButton}>
          Xóa bộ lọc
        </button>
      )}
    </div>
  );
}
