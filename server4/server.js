const express = require("express");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");

const app = express();

//middleware 
app.use(express.json());

//database 
connectDB();

//routes
app.use("/api", userRoutes);

//test route
app.get("/", (req, res) =>{
    res.send("MVC server running");
});
const port = 3000;
app.listen(port, () =>{
    console.log(`server running on port ${port}`);
});
