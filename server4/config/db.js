const mongoose = require("mongoose");

const connectDB = async () =>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/raw_crud");
        console.log("mongoDB connected");
    }catch(err){
        console.error(err.message);
        process.exit(1);
    }
};

module.exports = connectDB;