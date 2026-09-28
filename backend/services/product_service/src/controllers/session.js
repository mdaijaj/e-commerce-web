const prisma = require("../config/db");

const {
  verifyRefreshToken
} = require("../utils/jwt");

const {
  hashRefreshToken
} = require("../services/token");

const AppError = require("../middleware/error");

const logout = async (req, res, next) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (refreshToken) {
      try {
        const decoded =verifyRefreshToken(refreshToken);
        await prisma.session.updateMany({
          where: {
            id: decoded.sessionId,
            userId: decoded.sub,
            revokedAt: null
          },
          data: {
            revokedAt: new Date()
          }
        });
      } catch (error) {
        // Token is already invalid/expired.
      }
    }

    res.clearCookie("refreshToken");
    return res.json({
      success: true,
      message: "Logout successful"
    });
  } catch (error) {
    next(error);
  }
};

const logoutAll = async (req, res,next) => {
  try {
    await prisma.session.updateMany({
      where: {
        userId: req.user.id,
        revokedAt: null
      },
      data: {
        revokedAt: new Date()
      }
    });

    res.clearCookie(
      "refreshToken"
    );
    return res.json({
      success: true,
      message:
        "Logged out from all devices"
    });
  } catch (error) {
    next(error);
  }
};

const refresh = async (req,res,next) => {
  try {
    const refreshToken =req.cookies.refreshToken;
    if (!refreshToken) {
      throw new AppError(
        "Refresh token required",
        401
      );
    }

    const decoded = verifyRefreshToken(refreshToken);
    const tokenHash =hashRefreshToken(refreshToken);
    const session = await prisma.session.findFirst({
        where: {
          id: decoded.sessionId,
          userId: decoded.sub,
          refreshTokenHash:tokenHash,
          revokedAt: null,
          expiresAt: {
            gt: new Date()
          }
        },
        include: {
          user: true
        }
      });
    if (!session) {
      throw new AppError(
        "Invalid refresh token",
        401
      );
    }

    /*
     * Refresh token rotation:
     * revoke current session
     * create a new session/token pair
     */

    await prisma.session.update({
      where: {
        id: session.id
      },
      data: {
        revokedAt: new Date()
      }
    });

    const crypto =require("crypto");
    const {
      createTokenPair
    } = require("../services/token.service");

    const newSessionId = crypto.randomUUID();
    const tokens =createTokenPair(
        session.user,
        newSessionId
      );

    const newHash =hashRefreshToken(
        tokens.refreshToken
      );

    const expiresAt =
      new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await prisma.session.create({
      data: {
        id: newSessionId,
        userId:session.user.id,
        refreshTokenHash: newHash,
        userAgent: req.headers["user-agent"],
        ipAddress:req.ip,
        expiresAt
      }
    });

    res.cookie(
      "refreshToken",
      tokens.refreshToken,
      {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000
      }
    );

    return res.json({
      success: true,
      data: {
        accessToken:
          tokens.accessToken
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  logout,
  logoutAll,
  refresh
};