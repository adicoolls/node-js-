const {WebSocketServer} = require("ws");

//create websocket server on port 8080
const wss = new WebSocketServer({port : 8080});

wss.on("connection", (ws) => {
    console.log("client connected");

    // when message comes from client 
    ws.on("message", (message) => {
        console.log("Client says:", message.toString());

        // send reply to client
        ws.send("hello from server");
    })
})