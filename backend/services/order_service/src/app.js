const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const swaggerUi = require("swagger-ui-express");
const openapiSpec = require("./openapi");

const orderRoutes = require("./routes/order");

const errorMiddleware = require("./middleware/error");

const app = express();

const secureHelmet = helmet();
const docsHelmet = helmet({ contentSecurityPolicy: false });

app.use((req, res, next) => {
  const middleware = req.path.startsWith("/api-docs")
    ? docsHelmet
    : secureHelmet;

  middleware(req, res, next);
});

app.use(cors());

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    success: true,

    service: "order-service",

    status: "UP",
  });
});

app.get("/api-docs.json", (req, res) => {
  res.json(openapiSpec);
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapiSpec));

app.use("/api/v1/orders", orderRoutes);

app.use(errorMiddleware);

module.exports = app;
