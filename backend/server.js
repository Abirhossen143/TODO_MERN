require("dotenv").config();
const express = require("express");
const Task = require("./models/task.model");
const routes = require("./routes");
// db import
const ConnectDb = require("./db/db");
const cors = require("cors");
const connectDB = require("./db/db");
const cookieParser = require("cookie-parser");
const app = express();

// CORS configuration to allow frontend to send cookies
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(routes);

const MONGO = process.env.MONGODB_URL;
const PORT = process.env.PORT ?? 8000;

connectDB(MONGO)
  .then(
    () => {
      console.log("Connected To The Database");
    },
    app.listen(PORT, () => {
      console.log(`App listening on port ${PORT}`);
    }),
  )
  .catch(() => {
    console.log("Connection failed");
  });
