import mongoose from "mongoose"
import {ENV} from "./env.js"

const connectDB = async () => {
    try {
        if(!ENV.DB_URL){
            throw new Error("DB_URL is not defined in environment variables");
        }
        const connectionInstance = await mongoose.connect(ENV.DB_URL);
        console.log(`✅ MongoDB Connected: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.log("Error connecting to db",error);
        process.exit(1);
    }
}

export default connectDB;