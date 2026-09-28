const express =require("express");

const cors =
  require("cors");

const helmet =
  require("helmet");

const cookieParser =
  require("cookie-parser");

const env =
  require("./config/env");

const authRoutes =
  require("./routes/auth");

const authRateLimiter =
  require("./middleware/rate_limit");

const errorMiddleware =
  require("./middleware/error");

const app =
  express();

app.use(
  helmet()
);

app.use(
  cors({
    origin: env.clientUrl,

    credentials: true
  })
);

app.use(
  express.json({
    limit: "1mb"
  })
);

app.use(
  express.urlencoded({
    extended: true
  })
);

app.use(
  cookieParser()
);

app.get(
  "/health",
  (req, res) => {

    res.json({
      success: true,
      service: "auth-service",
      status: "UP"
    });
  }
);

app.use(
  "/api/v1/auth",
  authRateLimiter,
  authRoutes
);

app.use(
  errorMiddleware
);

module.exports =
  app;