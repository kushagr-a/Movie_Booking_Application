import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.DB_URL, {
            dbName: process.env.DB_NAME
        })
        console.log(`Connected to MongoDB: ${connection.connection.host}`);
    } catch (error) {
        console.log("Error connecting to MongoDB", error.message);
        process.exit(1); // stop the app if DB fails
    }
}

export default connectDB