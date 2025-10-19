import dotenv from "dotenv"
import app from "./app.js";
import connectDB from "./db/db.config.js";

dotenv.config({ path: "./.env" })

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        // First connect to DB
        await connectDB();

        //Then start server only if DB connected successfully
        const server = app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

        // Graceful shutdown
        process.on("SIGINT", () => {
            console.log("Sutting down application");
            server.close(() => process.exit(0));
        })
        process.on("SIGTERM", () => {
            console.log("App terminated...");
            server.close(() => process.exit(0))
        })
    } catch (error) {
        console.error("Server startup failed", error.message);
    }
}

startServer();

