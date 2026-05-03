// src/util/helper.js
import axios from "axios";
import { Config } from "./config";

// ✅ General reusable request function
export const request = async (url = "", method = "get", data = {}) => {
  try {
    const options = {
      url: `${Config.base_url}/${url}`,
      method,
      headers: {
        "Content-Type": "application/json",
        ...(Config.token && { Authorization: `Bearer ${Config.token}` }),
      },
    };

    if (method.toLowerCase() === "get") {
      options.params = data;
    } else {
      options.data = data;
    }

    const res = await axios(options);
    return res.data;
  } catch (err) {
    console.error("API Error:", err.message);
    return false;
  }
};
