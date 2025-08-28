const mongoose = require("mongoose");

const connectDB = async () => {
  try {

    await mongoose.connect("mongodb+srv://sauraveduofficial_db_user:LSN0otP3MTGtA2g9@cluster0.iefyzeg.mongodb.net/",{
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected");
    
  } catch (error) {
    console.log(error)
  }
};

module.exports = connectDB;

//LSN0otP3MTGtA2g9