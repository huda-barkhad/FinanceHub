import { server } from "./server.mjs";
import { settings } from "./config/settings.mjs";
server().listen(settings.port, settings.host);
