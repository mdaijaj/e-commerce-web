const app =
  require("./app");

const env =
  require("./config/env");

const prisma =
  require("./config/db");

const {
  connectRedis
} = require("./config/redis");

const startServer =
  async () => {

    try {

      await prisma.$connect();

      console.log(
        "PostgreSQL connected through Prisma"
      );

      await connectRedis();

      app.listen(
        env.port,
        () => {

          console.log(
            `Auth Service running on port ${env.port}`
          );
        }
      );

    } catch (error) {

      console.error(
        "Server startup failed:",
        error
      );

      process.exit(1);
    }
  };

startServer();