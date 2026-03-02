import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = "http://localhost:3001/favorites";

export const fetchTeam = createAsyncThunk(
  "team/fetchTeam",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error("Failed to fetch team");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const addToTeam = createAsyncThunk(
  "team/addToTeam",
  async ({ pokemon, nickname }, { rejectWithValue, getState }) => {
    try {
      const { team } = getState().team;

      if (team.some((p) => p.pokemonId === pokemon.id)) {
        return rejectWithValue("Pokemon này đã có trong đội!");
      }

      const newFavorite = {
        pokemonId: pokemon.id,
        name: pokemon.name,
        nickname: nickname || pokemon.name,
        image: pokemon.image,
        types: pokemon.types,
        addedAt: new Date().toISOString(),
      };

      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newFavorite),
      });

      if (!response.ok) {
        throw new Error("Failed to add Pokemon to team");
      }

      const savedFavorite = await response.json();
      return { pokemon: savedFavorite, nickname: nickname || pokemon.name };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const updateNickname = createAsyncThunk(
  "team/updateNickname",
  async ({ id, newNickname }, { rejectWithValue, getState }) => {
    try {
      const { team } = getState().team;
      const pokemon = team.find((p) => p.id === id);

      if (!pokemon) {
        throw new Error("Pokemon not found in team");
      }

      const updated = { ...pokemon, nickname: newNickname };

      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });

      if (!response.ok) {
        throw new Error("Failed to update nickname");
      }

      return { id, newNickname };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const removeFromTeam = createAsyncThunk(
  "team/removeFromTeam",
  async (id, { rejectWithValue, getState }) => {
    try {
      const { team } = getState().team;
      const pokemon = team.find((p) => p.id === id);

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to remove Pokemon from team");
      }

      return { id, pokemonName: pokemon?.nickname || pokemon?.name };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const teamSlice = createSlice({
  name: "team",
  initialState: {
    team: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTeam.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTeam.fulfilled, (state, action) => {
        state.loading = false;
        state.team = action.payload;
      })
      .addCase(fetchTeam.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addToTeam.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addToTeam.fulfilled, (state, action) => {
        state.loading = false;
        state.team.push(action.payload.pokemon);
      })
      .addCase(addToTeam.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateNickname.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateNickname.fulfilled, (state, action) => {
        state.loading = false;
        const { id, newNickname } = action.payload;
        const pokemon = state.team.find((p) => p.id === id);
        if (pokemon) {
          pokemon.nickname = newNickname;
        }
      })
      .addCase(updateNickname.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(removeFromTeam.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeFromTeam.fulfilled, (state, action) => {
        state.loading = false;
        state.team = state.team.filter((p) => p.id !== action.payload.id);
      })
      .addCase(removeFromTeam.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError } = teamSlice.actions;

export const selectIsInTeam = (pokemonId) => (state) => {
  return state.team.team.some((p) => p.pokemonId === pokemonId);
};

export default teamSlice.reducer;
