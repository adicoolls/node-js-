const express = require("express");
const fs = require("fs");
const app = express();
app.use(express.json());
const port = 3000;
// middleware
app.use(express.urlencoded({extened:false}));
app.use((req, res, next) =>{
  fs.appendFile("log.txt", ` \n${Date.now()} : ${req.method} : ${req.path}`, (err, data)=>{
    if(err){
      console.log(err);
    }
    console.log("hello from middleware 1");
  
     next();
  })
 
});

const readUsers = () => {
  const data = fs.readFileSync("./MOCK_DATA.json", "utf-8");
  return JSON.parse(data);
};

app.get("/", (req, res) => {
  res.setHeader("myName", "aditya kulkarni");
  res.send("hello from node js");
});

app.get("/users", (req, res) => {
  const users = readUsers();
  res.status(200);
  res.json(users);
  console.log("running on users")
});

app.get("/users/:id", (req, res) =>{
  const users = readUsers();
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);

  if(!user){
    return res.status(404).json({message: "user not found"});

  }
  res.status(200).json(user);
});

//get request for a id whose name is sharona



app.post("/users", (req, res) =>{
 // return res.json({status : "pending"});
    const body = req.body;
    console.log(body);
});

app.listen(port,() => {
    console.log(`the server is running on ${port}`);
});