import axios from "axios";
import { Character } from "../types/Character";

export const getCharacters = async (): Promise<Character[]> => {
  const res = await axios.get("http://localhost:3333/characters");
  return res.data;
};
