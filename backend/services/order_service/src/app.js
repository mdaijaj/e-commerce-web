const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const orderRoutes =
  require("./routes/order");

const errorMiddleware =
  require("./middleware/error");


const app = express();


app.use(helmet());

app.use(cors());

app.use(express.json());


app.get("/health", (req, res) => {

  res.json({

    success: true,

    service: "order-service",

    status: "UP"
  });
});


app.use(
  "/api/v1/orders",
  orderRoutes
);


app.use(errorMiddleware);


module.exports = app;