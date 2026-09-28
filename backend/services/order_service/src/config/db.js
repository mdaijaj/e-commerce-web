const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const connectDatabase = async () => {
  try {
    await prisma.$connect();

    console.log("PostgreSQL connected");
  } catch (error) {
    console.error("PostgreSQL connection failed:", error);

    process.exit(1);
  }
};

module.exports = {
  prisma,
  connectDatabase
};