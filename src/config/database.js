const mongoose = require("mongoose");

async function connectToDB() {
  try {
    console.log("URI =", JSON.stringify(process.env.MONGO_URI));// Add this line
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to Database");
  } catch (err) {
    console.log(err);
  }
}

module.exports = connectToDB;