import { Router } from "express";
import { createMovie, getMovie } from '../controllers/movie.controller.js'
import { get } from "mongoose";

const movieRouter = Router();

movieRouter.route("/createMovie").post(createMovie)
movieRouter.route("/:id").get(getMovie)

export default movieRouter;