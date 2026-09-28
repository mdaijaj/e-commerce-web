const jwt = require("jsonwebtoken");
const env = require("../config/env");
const AppError = require("../errors/AppError");

const authMiddleware = (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      throw new AppError("Access token required", 401);
    }

    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, env.jwtAccessSecret);

    req.user = {
      id: decoded.sub,
      role: decoded.role,
      sessionId: decoded.sessionId,
    };
    next();
  } catch (error) {
    next(new AppError("Invalid or expired access token", 401));
  }
};

module.exports = authMiddleware;
