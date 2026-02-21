import express from "express";
import AuthRoute from "./routes/authRoute.js";
import EventRoute from "./routes/eventRoute.js";

const server = express();

server.use(express.json());

server.use("/users", AuthRoute);
server.use("/events", EventRoute);

export default server;