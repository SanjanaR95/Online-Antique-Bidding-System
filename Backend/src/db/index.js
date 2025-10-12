import mongoose from "mongoose";

// Optional: pre-load models that set up indexes or hooks on import.
// import "../models/bid.model.js";
// import "../models/city.model.js";

const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing in .env");
  }

  // Optional: keep query behavior predictable
  mongoose.set("strictQuery", true);

  // If you use a specific DB name (DB_NAME in .env), you can pass it here
  const mongooseOptions = {};
  if (process.env.DB_NAME) {
    mongooseOptions.dbName = process.env.bidfair;
  }

  const conn = await mongoose.connect(process.env.MONGODB_URI, mongooseOptions);

  console.log(`✅ MongoDB connected: ${conn.connection.host}/${process.env.DB_NAME || "(default DB)"}`);
  return conn;
};

export default connectDB;
