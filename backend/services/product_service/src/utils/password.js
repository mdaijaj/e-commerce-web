const bcrypt = require("bcryptjs");
const env = require("../config/env");

const hashPassword = async (password) => {
  return bcrypt.hash(password, env.bcryptRounds);
};

const comparePassword = async (password, passwordHash) => {
  return bcrypt.compare(password, passwordHash);
};

module.exports = {
  hashPassword,
  comparePassword
};