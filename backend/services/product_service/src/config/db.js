const mongoose = require("mongoose");

const env = require("./env");

const connectDatabase = async () => {
  try {

    await mongoose.connect(
      env.mongoUri
    );

    console.log("MongoDB connected successfully");
    console.log("Database:", mongoose.connection.name);
    console.log("Host:", mongoose.connection.host);
    console.log("Port:", mongoose.connection.port);

  } catch (error) {

    console.error(
      "MongoDB connection failed:",
      error
    );

    process.exit(1);
  }
};

module.exports =
  connectDatabase;