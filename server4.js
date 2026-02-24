const http = require("http");
const fs = require("fs");
const url = require("url");

const myserver = http.createServer((req, res) => { 
    const log = req.socket.remoteAddress;
    console.log(log);
    res.end("hello from server");
    
    
});

myserver.listen(3000, () => console.log("open in 3000 port"));