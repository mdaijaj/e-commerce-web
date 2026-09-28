const prisma = require("../config/db");

const AppError = require("../errors/appError");

const {
  hashPassword,
  comparePassword
} = require("../utils/password");

const {
  createSession
} = require("./session");

const register = async ({
  firstName,
  lastName,
  email,
  password,
  userAgent,
  ipAddress
}) => {

  const normalizedEmail =
    email.trim().toLowerCase();

  const existingUser =
    await prisma.user.findUnique({
      where: {
        email: normalizedEmail
      }
    });

  if (existingUser) {
    throw new AppError(
      "Email already registered",
      409
    );
  }

  const passwordHash =
    await hashPassword(password);

  const user = await prisma.user.create({
    data: {
      firstName,
      lastName,
      email: normalizedEmail,
      passwordHash
    },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      role: true,
      status: true,
      emailVerified: true,
      createdAt: true
    }
  });

  return user;
};

const login = async ({
  email,
  password,
  userAgent,
  ipAddress
}) => {

  const normalizedEmail =
    email.trim().toLowerCase();

  const user =
    await prisma.user.findUnique({
      where: {
        email: normalizedEmail
      }
    });

  if (!user) {
    throw new AppError(
      "Invalid email or password",
      401
    );
  }

  if (user.status !== "ACTIVE") {
    throw new AppError(
      "Account is not active",
      403
    );
  }

  if (
    user.lockedUntil &&
    user.lockedUntil > new Date()
  ) {
    throw new AppError(
      "Account temporarily locked",
      423
    );
  }

  const passwordValid =
    await comparePassword(
      password,
      user.passwordHash
    );

  if (!passwordValid) {

    const attempts =
      user.failedLoginAttempts + 1;

    const shouldLock = attempts >= 5;

    await prisma.user.update({
      where: {
        id: user.id
      },
      data: {
        failedLoginAttempts: attempts,

        lockedUntil: shouldLock
          ? new Date(Date.now() + 15 * 60 * 1000)
          : null
      }
    });

    throw new AppError(
      "Invalid email or password",
      401
    );
  }

  await prisma.user.update({
    where: {
      id: user.id
    },
    data: {
      failedLoginAttempts: 0,
      lockedUntil: null,
      lastLoginAt: new Date()
    }
  });

  const sessionData =
    await createSession({
      user,
      userAgent,
      ipAddress
    });

  return {
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role
    },

    accessToken:
      sessionData.tokens.accessToken,

    refreshToken:
      sessionData.tokens.refreshToken
  };
};

const getUserById = async (userId) => {

  const user =
    await prisma.user.findUnique({
      where: {
        id: userId
      },

      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: true,
        status: true,
        emailVerified: true,
        createdAt: true
      }
    });

  if (!user) {
    throw new AppError(
      "User not found",
      404
    );
  }

  return user;
};

async function refreshAccessToken(refreshToken) {

    let decoded;

    try {
        decoded = verifyRefreshToken(refreshToken);
    } catch (error) {
        const authError = new Error("Invalid refresh token");
        authError.statusCode = 401;
        throw authError;
    }

    const session = await findSessionById(
        decoded.sessionId
    );

    if (!session) {
        const error = new Error("Session not found");
        error.statusCode = 401;
        throw error;
    }

    if (session.revoked_at) {
        const error = new Error("Session has been revoked");
        error.statusCode = 401;
        throw error;
    }

    if (new Date(session.expires_at) < new Date()) {
        const error = new Error("Refresh token expired");
        error.statusCode = 401;
        throw error;
    }

    const tokenHash = hashToken(refreshToken);

    if (tokenHash !== session.refresh_token_hash) {
        await revokeSession(session.id);

        const error = new Error("Invalid refresh token");
        error.statusCode = 401;
        throw error;
    }

    const user = await findUserById(decoded.sub);

    if (!user || user.status !== "ACTIVE") {
        const error = new Error("User not available");
        error.statusCode = 401;
        throw error;
    }

    const newAccessToken = generateAccessToken({
        sub: user.id,
        role: user.role,
        sessionId: session.id
    });

    return {
        accessToken: newAccessToken
    };
}

async function logout(sessionId) {

    await revokeSession(sessionId);

    return {
        message: "Logged out successfully"
    };
}


module.exports = {
  register,
  login,
  getUserById,
  logout,
  refreshAccessToken
};