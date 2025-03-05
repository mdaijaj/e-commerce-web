
const express = require("express");
const cors = require("cors");
const categoryRoutes = require("./src/route/index");

const PORT = process.env.PORT || 5000;

const app = express();
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    console.log("API is working...");
    return res.send({ message: "Welcome to the e-commerce application" });
});
app.use("/api", categoryRoutes); 

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
