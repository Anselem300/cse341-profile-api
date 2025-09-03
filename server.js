require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();
app.use(cors());

const port = 8080;
const client = new MongoClient(process.env.MONGO_URI);

async function main() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");

    // ✅ use your real DB and collection
    const db = client.db("cse341");  
    const collection = db.collection("profiles");

    app.get("/professional", async (req, res) => {
      try {
        const data = await collection.findOne({ professionalName: "Anselem Samuel" });
        if (!data) {
          return res.status(404).json({ error: "Profile not found" });
        }
        res.json(data);
      } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error fetching profile" });
      }
    });

    app.listen(port, () => {
      console.log(`🚀 Server running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
    process.exit(1);
  }
}

main();
