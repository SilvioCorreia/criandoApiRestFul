const Hapi = require("@hapi/hapi"); // Import the Hapi framework
const routes = require('./routes'); // Import routes from a separate file (if needed)

const init = async () => {
  const server = Hapi.server({
    port: 3000,
    host: "localhost",
  });

  server.route(routes); // Register routes

  await server.start(); // Inicia o servidor
  console.log("Server running on %s", server.info.uri);
};

process.on("unhandledRejection", (err) => {
  console.log(err);
  process.exit(1);
});

init();
