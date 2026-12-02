// const app = require("./app");

// const env = require("./config/env");

// const { connectDatabase } = require("./config/db");

// const startServer = async () => {
//   try {
//     await connectDatabase();
//     console.log("env", env)
//     app.listen(env.port, () => {
//       console.log(`Order Service running on port ${env.port}`);
//     });
//   } catch (error) {
//     console.error(error);

//     process.exit(1);
//   }
// };

// startServer();


const env = require("./config/env");
const { connectDB } = require("./config/db");
const app = require("./app");

const startServer = async () => {
  try {

    await connectDB();

    app.listen(env.port, () => {
      console.log(
        `Order Service running on port ${env.port}`
      );
    });

  } catch (error) {

    console.error(
      "Failed to start Order Service:",
      error
    );

    process.exit(1);
  }
};


startServer();