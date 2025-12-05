import { useQuery } from "@tanstack/react-query";
import { getCharacters } from "../api/characters.api";

export const useCharacters = () =>
  useQuery({
    queryKey: ["characters"],
    queryFn: getCharacters,
  });
