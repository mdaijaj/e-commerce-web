const crypto = require("crypto");

const prisma = require("../config/db");

const {
  createTokenPair,
  hashRefreshToken
} = require("./token");

const createSession = async ({
  user,
  userAgent,
  ipAddress
}) => {

  const temporarySessionId = crypto.randomUUID();

  const tokens = createTokenPair(
    user,
    temporarySessionId
  );

  const refreshTokenHash =
    hashRefreshToken(tokens.refreshToken);

  const expiresAt = new Date();

  expiresAt.setDate(
    expiresAt.getDate() + 7
  );

  const session = await prisma.session.create({
    data: {
      id: temporarySessionId,

      userId: user.id,

      refreshTokenHash,

      userAgent,

      ipAddress,

      expiresAt
    }
  });

  return {
    session,
    tokens
  };
};

module.exports = {
  createSession
};