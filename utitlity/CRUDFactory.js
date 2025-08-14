//create new battrery data in database -----success

const createbattery = (modelElement) => {
  return async (req, res) => {
    try {
      const { current, voltage, temperature, time } = req.body;

      if (
        current === undefined ||
        voltage === undefined ||
        temperature === undefined ||
        !time
      ) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      const battery = await modelElement.create(req.body);
      res.status(200).json({
        status: "success",
        message: "New batteryData Package is created",
        battery,
      });
    } catch (error) {
      console.error("[ERROR] Error saving battery data:", error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  };
};

//get battery by id ------success

const getAFactory = (ElementModel) => {
  return async (req, res) => {
    try {
      const batteryId = req.params.id;
      const battery = await ElementModel.findById(batteryId);
      if (!battery) {
        console.log("Not Found");
      }
      res.status(200).json({
        status: "success",
        message: "Successfully  gets",
        battery,
      });
    } catch (error) {
      res.status(500).json({
        status: "Failure",
        message: `ERROR: ${error}`,
      });
    }
  };
};

//get battery by id and fields-----Success

const getFactoryByIdAndFields = (ElementModel) => {
  return async (req, res) => {
    try {
      const { id, field } = req.params;
      //const { field } = req.body;
      const allowedFields = ["current", "voltage", "temperature", "time"];

      if (!allowedFields.includes(field)) {
        console.error(
          `Logging: Invalid field requested: ${field} for battery_id: ${id}`
        );
        return res.status(400).json({
          error: `Invalid field: ${field}. Allowed fields are: ${allowedFields.join(
            ", "
          )}`,
        });
      }

      const fieldData = await ElementModel.find({ _id: id })
        .select({ time: 1, [field]: 1 }) // Select time and the requested field, exclude _id
        .sort({ time: 1 })
        .lean();

      if (fieldData.length === 0) {
        console.warn(
          `Logging: No data found for battery_id: ${id} and field: ${field}`
        );
        return res.status(404).json({
          message: `No data found for battery ID: ${id} and field: ${field}`,
        });
      }

      console.log(`Logging: Retrieved field "${field}" for battery_id: ${id}`);
      res.status(200).json(fieldData);
    } catch (error) {
      console.error(
        "Logging: Error retrieving specific battery field data:",
        error
      );
      res.status(500).json({
        error: "Failed to retrieve specific battery data.",
        details: error.message,
      });
    }
  };
};

/**
 * GET /api/battery/:id/:field?start=:start&end=:end
 * Description: Retrieves specific information for a particular battery between a given start and end time from MongoDB.
 * Request Parameters:
 * id (path parameter): The unique ID of the battery.
 * field (path parameter): The specific field to retrieve (e.g., voltage).
 * start (query parameter): Start time for the data range (ISO 8601 format).
 * end (query parameter): End time for the data range (ISO 8601 format).
 */

const startEndConceptsOnGetIdAndField = (ElementModel) => {
  return async (req, res) => {
    try {
      const { id, field } = req.params;
      const { start, end } = req.query;

      const allowedFields = ["current", "voltage", "temperature", "time"];
      if (!allowedFields.includes(field)) {
        console.error(
          `Logging: Invalid field requested: ${field} for battery_id: ${id}`
        );
        return res.status(400).json({
          error: `Invalid field: ${field}. Allowed fields are: ${allowedFields.join(
            ", "
          )}`,
        });
      }
      //start and end in query

      let startTime, endTime;
      if (start) {
        startTime = new Date(start);
      }
      if (end) {
        endTime = new Date(end);
      }
      if (
        (start && isNaN(startTime.getTime())) ||
        (end && isNaN(endTime.getTime()))
      ) {
        throw new Error("Invalid date format for start or end time.");
      }

      // Build the query object for Mongoose

      const query = {
        battery_id: id,
      };

      if (startTime || endTime) {
        query.time = {};
        if (startTime) query.time.$gte = startTime;
        if (endTime) query.time.$lte = endTime;
      }

      const fieldData = await ElementModel.find(query)
        .select({ time: 1, [field]: 1, _id: 0 })
        .sort({ time: 1 })
        .lean();

      if (fieldData.length === 0) {
        console.warn(
          `Logging: No data found for battery_id: ${id}, field: ${field}, and time range: ${start}-${end}`
        );
        return res.status(404).json({
          message: `No data found for battery ID: ${id}, field: ${field}, in the specified time range.`,
        });
      }

      console.log(
        `Logging: Retrieved field "${field}" for battery_id: ${id} within time range: ${start}-${end}`
      );
      res.status(200).json(fieldData);
    } catch (e) {
      console.error(
        "Logging: Error retrieving battery data with time range:",
        error
      );
      res.status(500).json({
        error: "Failed to retrieve battery data with time range.",
        details: error.message,
      });
    }
  };
};

module.exports = { createbattery, getAFactory, getFactoryByIdAndFields, startEndConceptsOnGetIdAndField };
