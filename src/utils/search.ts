export const searchFilter = (term: string, name: string, location: string) => {
  return (
    name.toLowerCase().includes(term) ||
    location.toLowerCase().includes(term)
  );
};
