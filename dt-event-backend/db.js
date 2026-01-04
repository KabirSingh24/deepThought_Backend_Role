const {MongoClient} =require("mongodb")

const MONGO_URL = process.env.MONGO_URI;
const DB_NAME = "dt_assignment";

let db;

async function connectDB() {
  const client = new MongoClient(MONGO_URL);
  await client.connect();
  db = client.db(DB_NAME);
  console.log("MongoDB connected");
}

function getDB() {
  return db;
}

module.exports = { connectDB, getDB };