const fs = require("fs/promises");
const moment = require("moment"); // ត្រូវប្រាកដថាបាន install moment

exports.logError = async (controller, message_error, res) => {
  try {
    const timestamp = moment().format("DD/MM/YYYY HH:mm:ss");
    const path = "./logs/error.txt"; // សូមប្រាកដថា folder 'logs' មាន
    const logMessage = `${timestamp} | ${controller} | ${message_error}\n`;
    await fs.appendFile(path, logMessage);
    console.error("Error writing to log file:", error);
  } catch (error) {
    console.error("Error writing to log file:", error);
  }
  res.status(500).send("Internal Server Error!");
};