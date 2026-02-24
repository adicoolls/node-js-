// creating the first server 
const http = require('http');
const fs = require('fs');

const myserver = http.createServer((req, res) =>{  // creating the request handler 
   // console.log("successfully created the server");  // printing the text when ever server is started
   const logdata = {
    url : req.url,
    dat: Date,
    ip : req.socket.remoteAddress,
    device: req.headers["user-agent"]

   };
   

   fs.appendFile('log.txt',
    JSON.stringify(logdata, null, 2) + "\n" ,
     () => {
    res.end("hello from the server "); // sending the messege to the client
   })
   
    
});

myserver.listen(8888, () => console.log("server started"));