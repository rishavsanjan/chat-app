import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

import { PrismaClient } from "@prisma/client";



const app = express();
const server = http.createServer();
const prisma = new PrismaClient();

const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ["GET", "POST"]
    }
});

io.on("connection", (socket) => {
    console.log('User connected', socket.id);
    socket.on('send-message', (msg) => {
        io.emit('recieve-msg', msg);
        console.log(msg)
    });

})



server.listen(4000, () => {
    console.log(" Backend running  http://localhost:4000");
});