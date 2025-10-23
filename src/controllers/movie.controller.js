import { Movie } from "../models/movie.model.js"
import { getMovieById } from "../service/movie.service.js"
/**
 * 
 * @param {*} req 
 * @param {*} res 
 * @returns 
 */
const errorResponseBody = {
    err: {},
    data: {},
    message: "Something Went Wrong",
    success: false,
}

const successResponseBody = {
    err: {},
    data: {},
    message: "Successfully processed the request",
    success: true,

}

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

export const getMovie = async (req, res) => {
    try {
        const response = await getMovieById(req.params.id)
        successResponseBody.message = "Successfully fetched movie by ID"; // custom message

        if (response.err) {
            errorResponseBody.err = response.err
            return res.status(errorResponseBody.code).json(errorResponseBody)

        }
        successResponseBody.data = response;

        return res.status(200).json(successResponseBody);

    } catch (error) {
        console.log(error);
        return res.status(500).json(errorResponseBody)
    }
};

export const deleteMovie = async (req, res) => {
    try {
        const response = await Movie.findOne({
            _id: req.params.movieId
        })
        return res.status(200).json({
            success: true,
            error: {},
            message: "Successfully deleted the movie",
            data: response
        })
    } catch (err) {
        console.log(error);
        return res.status(500).json(errorResponseBody)
    }
}