import { createContext, useState, useContext, useEffect } from "react";
import { useToast } from "./ToastContext";

const TeamContext = createContext();

export function TeamProvider({ children }) {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    fetchTeam();
  }, []);

  const fetchTeam = async () => {
    try {
      const response = await fetch("http://localhost:3001/favorites");
      const data = await response.json();
      setTeam(data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching team:", err);
      setLoading(false);
    }
  };

  const addToTeam = async (pokemon, nickname) => {
    if (team.some((p) => p.pokemonId === pokemon.id)) {
      toast.warning("Pokemon này đã có trong đội!");
      return false;
    }

    try {
      const newFavorite = {
        pokemonId: pokemon.id,
        name: pokemon.name,
        nickname: nickname || pokemon.name,
        image: pokemon.image,
        types: pokemon.types,
        addedAt: new Date().toISOString(),
      };

      const response = await fetch("http://localhost:3001/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newFavorite),
      });

      if (response.ok) {
        const savedFavorite = await response.json();
        setTeam([...team, savedFavorite]);
        toast.success(`Đã thêm ${nickname || pokemon.name} vào đội!`);
        return true;
      }
    } catch (err) {
      console.error("Error adding to team:", err);
      toast.error("Không thể thêm Pokemon vào đội");
    }
    return false;
  };

  const updateNickname = async (id, newNickname) => {
    try {
      const pokemon = team.find((p) => p.id === id);
      const updated = { ...pokemon, nickname: newNickname };

      const response = await fetch(`http://localhost:3001/favorites/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });

      if (response.ok) {
        setTeam(team.map((p) => (p.id === id ? updated : p)));
        toast.success("Đã cập nhật nickname thành công!");
        return true;
      }
    } catch (err) {
      console.error("Error updating nickname:", err);
      toast.error("Không thể cập nhật nickname");
    }
    return false;
  };

  const removeFromTeam = async (id) => {
    try {
      const pokemon = team.find((p) => p.id === id);
      const response = await fetch(`http://localhost:3001/favorites/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setTeam(team.filter((p) => p.id !== id));
        toast.success(`Đã xóa ${pokemon?.nickname || pokemon?.name} khỏi đội!`);
        return true;
      }
    } catch (err) {
      console.error("Error removing from team:", err);
      toast.error("Không thể xóa Pokemon khỏi đội");
    }
    return false;
  };

  const isInTeam = (pokemonId) => {
    return team.some((p) => p.pokemonId === pokemonId);
  };

  const value = {
    team,
    loading,
    addToTeam,
    updateNickname,
    removeFromTeam,
    isInTeam,
  };

  return <TeamContext.Provider value={value}>{children}</TeamContext.Provider>;
}

export function useTeam() {
  const context = useContext(TeamContext);
  if (!context) {
    throw new Error("useTeam must be used within TeamProvider");
  }
  return context;
}
