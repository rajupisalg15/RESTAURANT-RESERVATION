import app from "./app.js";
import dotenv from "dotenv";

import dns from "node:dns/promises";
dns.setServers(["1.1.1.1", "8.8.8.8"]);
dotenv.config();
console.log("MONGO_URI loaded:", !!process.env.MONGO_URI);

console.log(
  "Mongo username:",
  process.env.MONGO_URI?.match(/mongodb\+srv:\/\/([^:]+):/)?.[1]
);
app.listen(process.env.PORT, ()=>{
    console.log(`SERVER HAS STARTED AT PORT ${process.env.PORT}`);
})
