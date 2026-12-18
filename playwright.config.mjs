export default {
  testDir: "e2e",
  use: { channel: process.env.BROWSER_CHANNEL || undefined },
  webServer: [
    {
      command: "node app/main.mjs",
      cwd: "backend",
      url: "http://127.0.0.1:4000/health",
    },
    {
      command: "npm start",
      cwd: "frontend",
      url: "http://localhost:3000",
      timeout: 60000,
    },
  ],
};
