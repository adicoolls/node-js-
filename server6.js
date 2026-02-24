// handling the methods 
const http = require("http");

const myserver = http.createServer((req, res) => {
    const method = req.method;
    const path = req.url;
    

    if((method === "GET") && (path === '/')) {
        res.writeHead(200, {"Content-type": "text/plain"});
        res.end("this is the home page");

    }
    else if((method === "GET") && (path === '/about')){
         res.writeHead(200, {"Content-type": "text/plain"});
        res.end("this is the about page");
    }
    else if((method === "POST") && (path === '/')){
        res.writeHead(200, {"Content-type": "text/plain"});
        res.end("successfully written in home page");
    }
    else{
        res.writeHead(404);
        res.end("page not found");
       
    }
})

myserver.listen(2000, () =>{
    console.log("the server is running on 2000 port");
})