const crypto = require("crypto");

const {
  generateAccessToken,
  generateRefreshToken
} = require("../utils/jwt");

const createTokenPair = (user, sessionId) => {

  const accessToken = generateAccessToken({
    sub: user.id,
    role: user.role,
    sessionId
  });

  const refreshToken = generateRefreshToken({
    sub: user.id,
    sessionId,
    tokenId: crypto.randomUUID()
  });

  return {
    accessToken,
    refreshToken
  };
};

const hashRefreshToken = (token) => {
  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
};

module.exports = {
  createTokenPair,
  hashRefreshToken
};