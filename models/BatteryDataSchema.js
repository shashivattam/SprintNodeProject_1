const mongoose = require("mongoose");

const batterySchema = {
  //   battery_id: {
  //     type: String,
  //     required: true,
  //     index: true, // Create an index on battery_id for efficient lookups
  //   },
  current: {
    type: Number,
    required: true,
  },
  voltage: {
    type: Number,
    required: true,
  },
  temperature: {
    type: Number,
    required: true,
  },
  time: {
    type: Date,
    required: true,
    index: true, // Create an index on time for efficient time-range queries
  },
};
const batteryData = new mongoose.Schema(batterySchema, { timestamps: true });

batteryData.index({ battery_id: 1, time: 1 });

module.exports = mongoose.model("battery", batteryData);
