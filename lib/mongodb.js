import { MongoClient } from "mongodb";

const url = process.env.MONGODB_URI;

let client;
let db;

export async function getDb() {
  if (db) return db;
  if (!client) {
    client = new MongoClient(url);
    await client.connect();
  }
  db = client.db("studylingo");
  return db;
}
