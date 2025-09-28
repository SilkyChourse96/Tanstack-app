import type {
  Character,
  CharactersResponse,
  FetchCharacterByIdFunction,
  FetchCharactersFunction,
} from "@/types/rickAndMorty.types";
import axios from "axios";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://rickandmortyapi.com/api";

// Fetch characters page (1-based)
export const fetchCharacters: FetchCharactersFunction = async (page = 1) => {
  const response = await axios.get<CharactersResponse>(
    `${BASE_URL}/character?page=${page}`
  );
  return response.data;
};

// Fetch single character by id
export const fetchCharacterById: FetchCharacterByIdFunction = async (id) => {
  const response = await axios.get<Character>(`${BASE_URL}/character/${id}`);
  return response.data;
};
