import { Router } from "express";
import { createMovie, getMovie, deleteMovie } from '../controllers/movie.controller.js'


const movieRouter = Router();

movieRouter.route("/createMovie").post(createMovie)
movieRouter.route("/:id").get(getMovie)
movieRouter.route("/deleteMovie/:id").delete(deleteMovie);

export default movieRouter;