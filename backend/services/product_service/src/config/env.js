require("dotenv").config();

const env = {
  port: Number(process.env.PORT) || 4002,

  nodeEnv:
    process.env.NODE_ENV || "development",

  mongoUri:
    process.env.MONGO_URI,

  redisUrl:
    process.env.REDIS_URL,

  jwtAccessSecret:
    process.env.JWT_ACCESS_SECRET,

  clientUrl:
    process.env.CLIENT_URL ||
    "http://localhost:5173"
};

if (!env.mongoUri) {
  throw new Error("MONGO_URI is required");
}

if (!env.jwtAccessSecret) {
  throw new Error(
    "JWT_ACCESS_SECRET is required"
  );
}

module.exports = env;