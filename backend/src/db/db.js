require("dotenv").config();
const mongoose=require("mongoose");

async function connectDB() {
    // await mongoose.connect("mongodb://localhost:27017/project-p1")
    await mongoose.connect(process.env.MONGO_URI)
    console.log("connected to db");
}

module.exports=connectDB