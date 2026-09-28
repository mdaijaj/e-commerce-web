const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const env = require("./config/env");
const productRoutes = require("./routes/product");
const categoryRoutes= require("./routes/category")
const errorMiddleware = require("./middleware/error");
const rateLimiter = require("./middleware/rate_limit");

const app = express();

app.use(helmet());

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

app.use(rateLimiter);
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use(errorMiddleware);

module.exports = app;
