const express =require("express");

const helmet =
require("helmet");

const swaggerUi =
require("swagger-ui-express");

const openapiSpec =
require("./openapi");

const cors =
require("cors");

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

const secureHelmet = helmet();
const docsHelmet = helmet({ contentSecurityPolicy: false });

app.use((req, res, next) => {
  const middleware = req.path.startsWith("/api-docs")
    ? docsHelmet
    : secureHelmet;

  middleware(req, res, next);
});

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

app.get("/api-docs.json", (req, res) => {
  res.json(openapiSpec);
});

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(openapiSpec)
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