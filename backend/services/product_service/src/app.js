const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const swaggerUi = require("swagger-ui-express");
const openapiSpec = require("./openapi");
const env = require("./config/env");
const productRoutes = require("./routes/product");
const categoryRoutes= require("./routes/category")
const errorMiddleware = require("./middleware/error");
const rateLimiter = require("./middleware/rate_limit");

const app = express();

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
    credentials: true,
  }),
);

app.use(
  express.json({
    limit: "2mb",
  }),
);

app.get("/health", (req, res) => {
  res.json({
    success: true,
    service: "product-service",
    status: "UP",
  });
});

app.get("/api-docs.json", (req, res) => {
  res.json(openapiSpec);
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapiSpec));

app.use(rateLimiter);
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use(errorMiddleware);

module.exports = app;
