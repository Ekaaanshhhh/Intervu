import mongoose from "mongoose"
import {ENV} from "./env.js"

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(ENV.DB_URL);
        console.log(`✅ MongoDB Connected: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.log("Error connecting to db",error);
        process.exit(1);
    }
}

export default connectDB;