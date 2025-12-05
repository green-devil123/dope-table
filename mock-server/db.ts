import { faker } from "@faker-js/faker";

export const generateCharacters = () => {
  return Array.from({ length: 1000 }).map(() => ({
    id: faker.string.uuid(),
    name: faker.person.firstName(),
    location: faker.helpers.arrayElement(["Konoha","Suna","Kiri","Iwa","Kumo"]),
    health: faker.helpers.arrayElement(["Healthy","Injured","Critical"]),
    power: faker.number.int({ min: 100, max: 10000 }),
    viewed: false
  }));
};
