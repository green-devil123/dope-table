export const healthFilter = (healths: string[], rowHealth: string) =>
  healths.length ? healths.includes(rowHealth) : true;
