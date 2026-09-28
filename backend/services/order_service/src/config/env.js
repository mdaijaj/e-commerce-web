require("dotenv").config();

console.log("tttt", process.env)
module.exports = {
  port: process.env.PORT || 4003
};