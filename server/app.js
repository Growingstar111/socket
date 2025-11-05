import express from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
app.use(cors());

const server = createServer(app);
const io = new Server(server, {
  cors: { origin: "*", credentials: true },
});

io.on("connection", (socket) => {
  console.log(" User Connected:", socket.id);

  socket.on("join", (room) => {
    socket.join(room);
    console.log(` User ${socket.id} joined room: ${room}`);
  });

  socket.on("message", ({ message, room }) => {
    console.log("Message received:", message, "for room:", room);
    io.to(room).emit("recieve-message", message);
  });


 

  socket.on("disconnect", () => {
    console.log(" User disconnected:", socket.id);
  });
});

server.listen(3000, () => {
  console.log(" Server listening on port 3000");
});
