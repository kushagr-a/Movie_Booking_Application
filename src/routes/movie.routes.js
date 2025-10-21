import { Router } from "express";
import { createMovie } from '../controllers/movie.controller.js'

const movieRouter = Router();

movieRouter.route("/createMovie").post(createMovie)
// movieRouter.route("/").post()
// movieRouter.route("/create").post()

export default movieRouter;