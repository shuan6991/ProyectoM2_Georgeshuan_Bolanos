import {
    getAllpost as getPost,
    getPostByID as postID,
    updatePostByID as updatePots,
    deletePostByID as deletePost,
    createNewPost as createPost
} from "../services/postService.js";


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

        console.log(author_id, title, content, published)

        if (!author_id || !title || !content || !published) {
            const error = new Error('Todos los campos son obligatorios')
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
        const {author_id, title, content, published } = req.body

        if (!author_id || !title || !content || !published) {
            const error = new Error('Todos los campos son obligatorios')
            error.status = 400
            throw error
        }

        const result = await createPost({author_id, title, content, published })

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

        const result = await deletePost(id)

        res.status(200).json({
            success: 'ok',
            data: result
        })

    } catch (error) {
        next(error)
    }
}