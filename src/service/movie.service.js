import { Movie } from "../models/movie.model.js";

export const getMovieById = async (id) => {
    const movie = await Movie.findById(id);
    if (!movie) {
        return {
            err: "No Movie found for the coresponding id provided",
            code: 404,

        }
    }
    return movie
}

