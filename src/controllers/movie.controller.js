import { Movie } from "../models/movie.model.js"

/**
 * 
 * @param {*} req 
 * @param {*} res 
 * @returns 
 */
export const createMovie = async (req, res) => {
    try {
        const movie = await Movie.create(req.body)
        return res.status(201).json({
            success: true,
            error: {},
            data: movie,
            message: "Successfully created a new movie"
        })
    } catch (err) {
        console.log(err)
        return res.status(500).json({
            success: false,
            error: err.message,
            message: "Internal Server Error",
        })
    }
}