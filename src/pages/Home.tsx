import { useState } from "react";
import { useCharacters } from "../hooks/useCharacters";
import { useDebounce } from "../hooks/useDebounce";
import { searchFilter } from "../utils/search";
import { Table } from "../components/Table/Table";
import { useSelection } from "../store/selection.store";

export const Home = () => {
  const { data, isLoading } = useCharacters();
  const [query, setQuery] = useState("");
  const debounced = useDebounce(query);

  const selected = useSelection((s) => s.selectedIds);

  if (isLoading) return <p>Loading...</p>;

  const filtered =
    data?.filter((row) =>
      searchFilter(debounced, row.name, row.location)
    ) || [];

  const markViewed = () => {
    console.log([...selected]);
  };

  return (
    <>
      <input
        placeholder="Search by name or location"
        onChange={(e) => setQuery(e.target.value)}
      />

      <button onClick={markViewed}>
        Mark Viewed / Unviewed
      </button>

      <Table data={filtered} />
    </>
  );
};
