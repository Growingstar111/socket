import { useState, useEffect, useMemo } from "react";
import { io } from "socket.io-client";

const App = () => {
  const [inputMsg, setInputMsg] = useState("");
  const [room, setRoom] = useState("");
  const [socketId, setSocketID] = useState("");
  const [arrayMessages, setArrayMessages] = useState("");
  const[group, setGroup]= useState('')

  const socket = useMemo(() => io("http://localhost:3000"), []);

  useEffect(() => {
    socket.on("connect", () => {
      setSocketID(socket.id);
      console.log(" User connected:", socket.id);
    });

    socket.on("message", ({ message, room }) => {
      console.log(" Received from server:", message, room);
    });

    socket.on("recieve-message", (data) => {
      setArrayMessages((arrayMessages) => [...arrayMessages, data]);
    });

    socket.on("disconnect", () => {
      console.log(" Socket disconnected");
    });

    return () => {
      socket.disconnect();
    };
  }, [socket]);

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Sending:", inputMsg);
    socket.emit("message", { message: inputMsg, room });
    setInputMsg("");
  };

  const joinRoom = () => {
    socket.emit("join", group);
    console.log(` Joined room: ${group}`);
  };

  return (
    <>
      <h3>Socket.io Chat</h3>
      <h4>Socket ID: {socketId}</h4>

      <div>
        <p>TO</p>
        <input
          type="text"
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          placeholder="Type Room ID"
        />
      </div>

      <input
        type="text"
        value={inputMsg}
        onChange={(e) => setInputMsg(e.target.value)}
        placeholder="Type your message"
        />
      <button onClick={handleSubmit}>Send</button>
      <p>Received: {arrayMessages}</p>

       <p>Join Room</p>
  <input type="text " value={group} onChange={(e)=>setGroup(e.target.value)}  /> 
  <button onClick={joinRoom}>Join Room</button>
    </>
  );
};

export default App;
