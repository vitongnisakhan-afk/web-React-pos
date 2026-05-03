// src/util/helper.js
const fs = require("fs/promises");
const moment = require("moment");

// ១. នេះជាចំណុចសំខាន់! ហៅ connection ដែលអ្នកបានបង្កើតមកប្រើនៅទីនេះ
const db = require("./connection"); 

exports.logError = async (controller, message_error, res) => {
  try {
    const timestamp = moment().format("DD/MM/YYYY HH:mm:ss");
    const path = "./logs/error.txt"; 
    
    // Convert error ទៅ string ប្រសិនបើវាជា Object
    const msg = (message_error instanceof Error) ? message_error.message : message_error;
    
    const logMessage = `${timestamp} | ${controller} | ${msg}\n`;
    
    // បង្កើត file បើមិនទាន់មាន (flag: 'a' គឺ append)
    await fs.appendFile(path, logMessage, { flag: 'a' }); 
    
  } catch (err) {
    console.error("Error writing to log file:", err);
  }
  
  if(res){
      res.status(500).json({
          message: "Internal Server Error!",
          error: "Please check logs for details."
      });
  }
};

exports.isEmpty = (value) => {
    if (value === null || value === undefined || value === "") {
        return true;
    }
    return false;
};

// ២. Export db ចេញទៅឱ្យ Controller ប្រើ
module.exports = {
    db, 
    logError: exports.logError,
    isEmpty: exports.isEmpty
};