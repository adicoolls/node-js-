// 🧩 TASK 2: Request Counter Middleware (Intermediate)
// Goal: Count how many requests hit your server
// Rules
// Use a variable outside middleware
// Increment count on every request
// Log total requests

const express = require("express");

// creating the server
const app = express();
let count = 0;
app.use((req, res , next) => {
    count++;
    console.log("total request : " , count);
    next();

})
app.get("/", (req, res) =>{
    res.send("hello from server");
})
app.listen(3000, (req, res) => console.log("the server is started"));