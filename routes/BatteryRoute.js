const express = require("express");
const {
  getBatteryById,
  createNewBattery,
  getBatteryDetailsByIdAndField,
  getBatteryByIdAndFildByStartEndConcept,
} = require("../controllers/BatteryController");
const router = express.Router();

//API

router.get("/battery/:id", getBatteryById);

//router.get("/battery/:id/:field", getBatteryId);
router.get("/battery/:id/:field", getBatteryDetailsByIdAndField);
router.get("/battery/:id/:field", getBatteryByIdAndFildByStartEndConcept);
router.post("/battery/data", createNewBattery);

module.exports = router;


