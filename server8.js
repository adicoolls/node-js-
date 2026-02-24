// logger middleware = morgan 
const express = require("express");
const morgan = require("morgan");

// creating the app 
const app = express();

// use morgan logger
//app.use(morgan("dev"));
//app.use(morgan("combined"));
//app.use(morgan("tiny"));
app.use(morgan("common"));
app.get("/" , (req, res) =>{
    res.send("morgan is working");

});
app.listen(3000, () => console.log("server is started"))