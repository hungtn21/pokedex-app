import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchPokemons = createAsyncThunk(
  "pokemon/fetchPokemons",
  async ({ limit = 20, offset = 0 }, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch Pokemon list");
      }

      const data = await response.json();

      const pokemonDetails = await Promise.all(
        data.results.map(async (pokemon) => {
          const detailResponse = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${pokemon.name}`,
          );
          const detail = await detailResponse.json();
          return {
            id: detail.id,
            name: detail.name,
            image: detail.sprites.front_default,
            types: detail.types.map((item) => item.type.name),
          };
        }),
      );

      return pokemonDetails;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const fetchPokemonByName = createAsyncThunk(
  "pokemon/fetchPokemonByName",
  async (name, { rejectWithValue }) => {
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

      if (!response.ok) {
        throw new Error("Pokemon not found");
      }

      const data = await response.json();
      return {
        id: data.id,
        name: data.name,
        image: data.sprites.front_default,
        types: data.types.map((item) => item.type.name),
        height: data.height,
        weight: data.weight,
        abilities: data.abilities.map((item) => item.ability.name),
        stats: data.stats.map((item) => ({
          name: item.stat.name,
          value: item.base_stat,
        })),
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const pokemonSlice = createSlice({
  name: "pokemon",
  initialState: {
    list: [],
    selectedPokemon: null,
    loading: false,
    error: null,
    searchTerm: "",
    filterType: "",
  },
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setFilterType: (state, action) => {
      state.filterType = action.payload;
    },
    clearSelectedPokemon: (state) => {
      state.selectedPokemon = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPokemons.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPokemons.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchPokemons.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Failed to load Pokemon. Please try again later.";
      })
      .addCase(fetchPokemonByName.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPokemonByName.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedPokemon = action.payload;
      })
      .addCase(fetchPokemonByName.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to load Pokemon details.";
      });
  },
});

export const { setSearchTerm, setFilterType, clearSelectedPokemon } =
  pokemonSlice.actions;

export const selectFilteredPokemons = (state) => {
  const { list, searchTerm, filterType } = state.pokemon;
  return list.filter((pokemon) => {
    const matchesSearch = pokemon.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesType =
      !filterType || pokemon.types.includes(filterType.toLowerCase());
    return matchesSearch && matchesType;
  });
};

export default pokemonSlice.reducer;
