const http = require("http");
const url = require("url");

const myserver = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;

    if(path === '/'){
        res.end("this is home page");
    }
    else if(path === '/about'){
        res.end("this is about page");

    }
    else if (path === '/feedback'){
        res.end("this is feedback page");
    }
    
   
});
 myserver.listen(3000,() =>{console.log("the server is running in 3000 port")});