require("dotenv").config();

const env = {
  port: Number(process.env.PORT) || 4001,
  nodeEnv: process.env.NODE_ENV || "development",
  databaseUrl: process.env.DATABASE_URL,
  redisUrl: process.env.REDIS_URL,
  jwtAccessSecret: process.env.JWT_ACCESS_SECRET,
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET,
  accessTokenExpiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || "15m",
  refreshTokenExpiresIn:process.env.REFRESH_TOKEN_EXPIRES_IN || "7d",
  bcryptRounds:Number(process.env.BCRYPT_ROUNDS) || 12,
  clientUrl:process.env.CLIENT_URL || "http://localhost:5173"
};

module.exports = env;