import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

export const connectDB = async () => {
    const db = process.env.MONGO_URL;

    try {
        if (!db) {
            throw new Error("MONGO_URL not specified in config");
        }
        const { connection } = await mongoose.connect(db, { useNewUrlParser: true, useUnifiedTopology: true, serverSelectionTimeoutMS: 2000 });
        console.log(`MongoDB Connected to ${connection.host}`);
    } catch (error) {
        console.warn(`Local MongoDB connection failed (${error.message}). Initializing In-Memory MongoDB Server...`);
        try {
            const mongoServer = await MongoMemoryServer.create({
                binary: { version: '6.0.6' }
            });
            const mongoUri = mongoServer.getUri();
            const { connection } = await mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true });
            console.log(`In-Memory MongoDB Connected at ${connection.host}:${connection.port}`);
        } catch (memErr) {
            console.error("Failed to start In-Memory MongoDB Server:", memErr);
        }
    }
};