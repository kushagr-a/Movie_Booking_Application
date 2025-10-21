import { Router } from "express"
import movieRoutes from "./routes/movie.routes.js"

const apiRouter = Router()

apiRouter.use("/movie", movieRoutes)

export default apiRouter