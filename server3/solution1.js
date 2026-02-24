import express from "express";
import bodyParser from "body-parser";
import {dirname} from "path";
import {fileUrlToPath} from "url";
const __dirname = dirname(fileUrlToPath(import.meta.url ));

const app = express();
const port = 3000;

app.use(express.urlencoded({extended : true}));
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");

});
app.post("/submit", (req, res) => {
    console.log(req.body);

});
app.listen(port, () =>{
   console.log(`listening on port ${port}`);

});