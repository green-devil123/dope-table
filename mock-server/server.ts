import jsonServer from "json-server";
import { generateCharacters } from "./db";

const server = jsonServer.create();
const router = jsonServer.router({ characters: generateCharacters() });
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(router);

server.listen(3333);
