import {
    getAllpost as getPost,
    getPostByID as postID,
    updatePostByID as updatePots,
    deletePostByID as deletePost,
    createNewPost as createPost
} from "../services/postService.js";

import { validaPostID } from "../utils/validators.js";

export const getAllpost = async (req, res, next) => {
    try {
        const result = await getPost()

        res.status(200).json({
            suscces: 'ok',
            data: result
        })

    } catch (error) {
        next(error)
    }
}

export const getPostByID = async (req, res, next) => {
    try {
        const { id } = req.params
        const postId = Number(id)


        const errorId = validaPostID(postId)

        if (errorId) {
            const error = new Error(errorId)
            error.status = 400
            throw error
        }

        const result = await postID(id)

        res.status(200).json({
            success: 'ok',
            data: result
        })

    } catch (error) {
        next(error)
    }
}

export const updatePostByID = async (req, res, next) => {
    try {
        const { id } = req.params
        const { author_id, title, content, published } = req.body

        const postId = Number(id)
        const authorId = Number(author_id)

        const errorId = validaPostID(postId)
        const errorAuthorId = validarAuthorID(authorId)
        const errorTitle = validarTitle(title)
        const errorContent = validarContent(content)
        const errorPublished = validarPublished(published)

        if (errorId) {
            const error = new Error(errorId)
            error.status = 400
            throw error
        }

        if (errorAuthorId) {
            const error = new Error(errorAuthorId)
            error.status = 400
            throw error
        }

        if (errorTitle) {
            const error = new Error(errorTitle)
            error.status = 400
            throw error
        }

        if (errorContent) {
            const error = new Error(errorContent)
            error.status = 400
            throw error
        }

        if (errorPublished) {
            const error = new Error(errorPublished)
            error.status = 400
            throw error
        }

        const result = await updatePots({ id, author_id, title, content, published })

        res.status(201).json({
            success: 'ok',
            data: result
        })

    } catch (error) {
        next(error)
    }
}

export const createNewPost = async (req, res, next) => {

    try {
        const { author_id, title, content, published } = req.body

        const authorId = Number(author_id)

        const errorId = validaPostID(postId)
        const errorAuthorId = validarAuthorID(authorId)
        const errorTitle = validarTitle(title)
        const errorContent = validarContent(content)
        const errorPublished = validarPublished(published)

        if (errorId) {
            const error = new Error(errorId)
            error.status = 400
            throw error
        }

        if (errorAuthorId) {
            const error = new Error(errorAuthorId)
            error.status = 400
            throw error
        }

        if (errorTitle) {
            const error = new Error(errorTitle)
            error.status = 400
            throw error
        }

        if (errorContent) {
            const error = new Error(errorContent)
            error.status = 400
            throw error
        }

        if (errorPublished) {
            const error = new Error(errorPublished)
            error.status = 400
            throw error
        }

        const result = await createPost({ author_id, title, content, published })

        res.status(201).json({
            success: 'ok',
            data: result
        })

    } catch (error) {
        next(error)
    }
}

export const deletePostByID = async (req, res, next) => {
    try {
        const { id } = req.params

        const postId = Number(id)


        const errorId = validaPostID(postId)

        if (errorId) {
            const error = new Error(errorId)
            error.status = 400
            throw error
        }

        const result = await deletePost(id)

        res.status(200).json({
            success: 'ok',
            data: result
        })

    } catch (error) {
        next(error)
    }
}