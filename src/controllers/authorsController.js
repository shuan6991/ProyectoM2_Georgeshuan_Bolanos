import {
    getAllAuthors as getAuthors,
    getAuthorByID as authorID,
    updateAuthorByID as updateAuthor,
    createNewAuthor as createAuthor,
    deleteAuthorByID as deleteAuthor
} from "../services/authorsService.js";


export const getAllAuthors = async (req, res, next) => {
    try {
        const result = await getAuthors()

        res.status(200).json({
            suscces: 'ok',
            data: result
        })

    } catch (error) {
        next(error)
    }
}

export const getAuthorByID = async (req, res, next) => {
    try {
        const { id } = req.params

        const result = await authorID(id)

        res.status(200).json({
            success: 'ok',
            data: result
        })

    } catch (error) {
        next(error)
    }
}

export const updateAuthorByID = async (req, res, next) => {
    try {
        const { id } = req.params
        const { name, email, bio } = req.body

        if (!name || !email) {
            const error = new Error('Todos los campos son obligatorios')
            error.status = 400
            throw error
        }

        const result = await updateAuthor({ id, name, email, bio })

        res.status(201).json({
            success: 'ok',
            data: result
        })

    } catch (error) {
        next(error)
    }
}

export const createNewAuthor = async (req, res, next) => {

    try {
        const { name, email, bio } = req.body

        if (!name || !email) {
            const error = new Error('Todos los campos son obligatorios')
            error.status = 400
            throw error
        }

        const result = await createAuthor({ name, email, bio })

        res.status(201).json({
            success: 'ok',
            data: result
        })

    } catch (error) {
        next(error)
    }
}

export const deleteAuthorByID = async (req, res, next) => {
    try {
        const { id } = req.params

        const result = await deleteAuthor(id)

        res.status(200).json({
            success: 'ok',
            data: result
        })

    } catch (error) {
        next(error)
    }
}