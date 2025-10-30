import { MongoClient } from "mongodb";

const DB_URL = process.env.DB_URL;
const DB_NAME = process.env.DB_NAME;

const client = new MongoClient(DB_URL!);

await client.connect();

const db = client.db(DB_NAME);

export default db;
