import { server } from "./server.mjs";
server().listen(
  Number(process.env.PORT || 4000),
  process.env.HOST || "127.0.0.1",
);
