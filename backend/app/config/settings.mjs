export const settings = {
  port: Number(process.env.PORT || 4000),
  host: process.env.HOST || "127.0.0.1",
  database: process.env.DB_FILE || "financehub.sqlite",
  origin: process.env.WEB_ORIGIN || "http://localhost:3000",
};
