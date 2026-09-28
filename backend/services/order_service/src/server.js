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


const app = require("./app");
const env = require("./config/env");
const { connectDatabase } = require("./config/db");

const startServer = async () => {
  try {
    await connectDatabase();

    app.listen(env.port, () => {
      console.log(`Order Service running on port ${env.port}`);
    });

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

startServer();