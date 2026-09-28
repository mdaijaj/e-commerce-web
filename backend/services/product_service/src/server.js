const app = require("./app");

const env = require("./config/env");

const connectDatabase = require("./config/db");

const { connectRedis } = require("./config/redis");

const startServer = async () => {
  try {
    await connectDatabase();

    await connectRedis();

    app.listen(
      env.port,

      () => {
        console.log(`Product Service running on port ${env.port}`);
      },
    );
  } catch (error) {
    console.error("Server startup failed:", error);

    process.exit(1);
  }
};

startServer();
