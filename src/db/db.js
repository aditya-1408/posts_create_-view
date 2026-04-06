const mongoose = require('mongoose');
async function connectDB() {
    await mongoose.connect(
      "mongodb+srv://yt:abcd@backend.jfpr84u.mongodb.net/project1",
    );
    console.log("Connected to MongoDB");
}

module.exports = connectDB;