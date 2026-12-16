// src/app.ts
import express from "express";
var app = express();
app.get("/", (req, res) => {
  res.send("Event management api is running");
});
var app_default = app;

// src/db/index.ts
import { Pool } from "pg";
import dotenv from "dotenv";
dotenv.config();
var pool = new Pool({
  connectionString: process.env.DATABASE_URL
});
var initDB = async () => {
  try {
    await pool.query(`
            SELECT NOW()
            `);
    console.log("Database connected successfully!");
  } catch (error) {
    console.log("Database connected Failed", error);
  }
};

// src/server.ts
var port = process.env.PORT || 5e3;
var main = async () => {
  try {
    await initDB();
    app_default.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.log("failed to start server:", error);
  }
};
main();
//# sourceMappingURL=server.js.map