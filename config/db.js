const mongoose = require("mongoose");
const dns = require('dns'); 

dns.setServers([
  '1.1.1.1',
  '8.8.8.8'
])

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("DB connected successfully");
  } catch (err) {
    console.log("DB failed:", err.message);
    process.exit(1);
  }
};

module.exports = connectDb;
