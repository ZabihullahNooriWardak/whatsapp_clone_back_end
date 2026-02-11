import express from 'express';
import cors from 'cors';
import http from 'http';
import { Server } from "socket.io";



const app = express();

const PORT = 3000;
//process.env.PORT ||3000


app.use(express.json());

app.use(cors());

const server = http.createServer(app);

var io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});


io.on('connection', (socket) => {
    console.log('connected');

    socket.on("message_from_flutter", (data) => {
        console.log('from flutter  : ', data);
        socket.emit('message_from_node', {
            reply: "hello from node.js",
            received: data,
        });
    });

    socket.on('disconnect', () => {
        console.log('disconnected');
    })

});

server.listen(PORT, "0.0.0.0", () => {
    console.log('server running');
});