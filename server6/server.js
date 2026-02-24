const express = require("express");
const {connectToMongoDB} = require("./connect");
const app = express();
const port = 3000;
const urlRoute = require('./routes/url');


app.use(express.json());
app.use("/", urlRoute);

connectToMongoDB("mongodb://localhost:27017/short-url2")
.then(() => console.log("mongodb is connected"))
.catch((err) => console.log(err));


app.listen(port , () => console.log (`the server is running on port :  ${port}`));