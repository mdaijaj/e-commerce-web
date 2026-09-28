const {
  createClient
} = require("redis");

const env =
  require("./env");

const redisClient =
  createClient({
    url: env.redisUrl
  });

redisClient.on(
  "error",
  (error) => {
    console.error(
      "Redis Error:",
      error
    );
  }
);

const connectRedis =
  async () => {

    if (
      !redisClient.isOpen
    ) {
      await redisClient.connect();
    }

    console.log(
      "Redis connected successfully"
    );
  };

module.exports = {
  redisClient,
  connectRedis
};