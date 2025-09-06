const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const config = require("../config/index");
const routes = require("./routes");
const http = require("http");

const app = express();
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server);

const onlineUsers = new Set();

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
  onlineUsers.add(socket.id);
  io.emit("onlineUsers", Array.from(onlineUsers));

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
    onlineUsers.delete(socket.id);
    io.emit("onlineUsers", Array.from(onlineUsers));
  });
});

// Middleware
app.use(cors({ origin: true, credentials: true }));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/server/uploads", express.static("server/uploads"));
app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", req.headers.origin);
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept"
  );
  next();
});

app.use("/", routes);

mongoose
  .connect(config.mongoURI)
  .then(async () => {
    console.info("Connected to MongoDB");
    const PORT = process.env.PORT || config.PORT;
    server.listen(PORT, () => console.info(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error("MongoDB connection error:", err));
