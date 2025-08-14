const express = require("express");
const mongoose = require("mongoose");
const BatteryData = require("../project_2/models/BatteryDataSchema");
const app = express();
app.use(express.json());
const cors = require("cors");
app.use(cors());

const dotEnv = require("dotenv");
const batteryRouter = require("./routes/BatteryRoute");

dotEnv.config();

const { PORT, MONGODB_URI } = process.env;

//mongodb connection

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("mongoDb connected successfully");
  })
  .catch((error) => {
    console.log("ERROR:", error);
  });

app.use("/api", batteryRouter);

//server Listening

app.listen(PORT, () => {
  console.log("SERVER running on", PORT);
});
