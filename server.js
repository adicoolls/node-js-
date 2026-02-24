const http = require("http");

const server = http.createServer((req, res) =>{
    res.writeHead(200, {"Content-Type":"text/plain"});
    res.end("hello from node.js on vs code!");

});

server.listen(3000, () =>{
    console.log("server running at http://localhost:3000");
})

/*
function greet(name, callback) {     how call back function works
  console.log("Hello " + name);
  callback();
}

greet("Aditya", function() {
  console.log("Callback executed");
});
 */