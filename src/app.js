import express from "express"
import path from "path"

const app = express();

// Middleware
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static(path.join(process.cwd(), "public")));

// ROUTES
app.get("/", (req, res) => {
    res.json({
        message: "server is running",
        success: true
    })
})

export default app;