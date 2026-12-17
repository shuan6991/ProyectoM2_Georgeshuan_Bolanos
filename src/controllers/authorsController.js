import {
    getAllAuthors as getAuthors,
    getAuthorByID as authorID,
    updateAuthorByID as updateAuthor,
    createNewAuthor as createAuthor,
    deleteAuthorByID as deleteAuthor
} from "../services/authorsService.js";

import { validaEmail, validarAuthorID, validarNombre } from "../utils/validators.js";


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
        const authorId = Number(id)

        const errorId = validarAuthorID(authorId)

        if (errorId) {
            const error = new Error(errorId)
            error.status = 404
            throw error
        }



        const result = await authorID(authorId)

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
        const { id } = req.params;
        const { name, email, bio } = req.body;
        const authorId = Number(id);


        const errorId = validarAuthorID(authorId);
        const errorName = validarNombre(name)
        const errorEmail = validaEmail(email)

        if (errorId) {
            const error = new Error(errorId)
            error.status = 400
            throw error
        }

        if (errorName) {
            const error = new Error(errorName)
            error.status = 400
            throw error
        }

        if (errorEmail) {
            const error = new Error(errorEmail)
            error.status = 400
            throw error
        }


       const result = await updateAuthor({id: authorId, name,  email, bio});

        res.status(200).json({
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

        const errorName = validarNombre(name)
        const errorEmail = validaEmail(email)

        if (errorName) {
            const error = new Error(errorName)
            error.status = 400
            throw error
        }

        if (errorEmail) {
            const error = new Error(errorEmail)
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

        const authorId = Number(id)

        const errorId = validarAuthorID(authorId)

        if (errorId) {
            const error = new Error(errorId)
            error.status = 400
            throw error
        }

        const result = await deleteAuthor(authorId)

        res.status(200).json({
            success: 'ok',
            data: result
        })

    } catch (error) {
        next(error)
    }
}