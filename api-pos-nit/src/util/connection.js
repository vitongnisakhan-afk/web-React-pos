// src/util/connection.js
const mysql = require("mysql2/promise");
const config = require("./config"); // ✅ very important

const pool = mysql.createPool({
  host: config.db.HOST,
  user: config.db.USER,
  password: config.db.PASSWORD,
  database: config.db.DATABASE,
  port: config.db.PORT,
  namedPlaceholders: true,
});

module.exports = pool;
