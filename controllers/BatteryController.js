const BatteryDataSchema = require("../models/BatteryDataSchema");
const {
  getAFactory,
  createbattery,
  getFactoryByIdAndFields,
  startEndConceptsOnGetIdAndField,
  //updateData,
} = require("../utitlity/CRUDFactory");

const createNewBattery = createbattery(BatteryDataSchema);

const getBatteryById = getAFactory(BatteryDataSchema);

const getBatteryByIdAndFildByStartEndConcept =
  startEndConceptsOnGetIdAndField(BatteryDataSchema);

//const getBatteryByFieldId = getBatteryByIdAndFileld(BatteryDataSchema);
//const updateBateryDetails = updateData(BatteryDataSchema);

const getBatteryDetailsByIdAndField =
  getFactoryByIdAndFields(BatteryDataSchema);

module.exports = {
  createNewBattery,
  getBatteryById,
  getBatteryDetailsByIdAndField,
  getBatteryByIdAndFildByStartEndConcept,
};
