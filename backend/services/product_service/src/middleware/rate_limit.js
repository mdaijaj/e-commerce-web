const rateLimit = require("express-rate-limit");

const productRateLimiter = rateLimit({
  windowMs: 60 * 1000,

  max: 100,

  standardHeaders: true,

  legacyHeaders: false,

  message: {
    success: false,

    message: "Too many requests",
  },
});

module.exports = productRateLimiter;
