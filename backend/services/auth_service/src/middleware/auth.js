const {
  verifyAccessToken
} = require("../utils/jwt");

const AppError =
  require("../errors/appError");

const authMiddleware = (req,res,next) => {
  try {
    const authorization = req.headers.authorization;
    if (
      !authorization ||
      !authorization.startsWith("Bearer ")
    ) {
      throw new AppError(
        "Access token required",
        401
      );
    }

    const token =authorization.split(" ")[1];
    const decoded =verifyAccessToken(token);
    req.user = {
      id: decoded.sub,
      role: decoded.role,
      sessionId:decoded.sessionId
    };
    next();
  } catch (error) {
    next(
      new AppError(
        "Invalid or expired access token",
        401
      )
    );
  }
};

module.exports = authMiddleware;