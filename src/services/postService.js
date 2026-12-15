import {
    getAllpost as getPost,
    getPostByID as postID,
    updatePostByID as updatePots,
    deletePostByID as deletePost,
    createNewPost as createPost
} from "../models/postModel.js";


export const getAllpost = async () => {
    const result = await getPost()

    if (result.length === 0) {
        const error = new Error('No se encontraron posts en la base de datos')
        error.status = 404
        throw error
    }

    return result
}

export const getPostByID = async (id) => {
    const result = await postID(id)

    if (!result) {
        const error = new Error(`No se encontro el post con el id ${id}`)
        error.status = 404
        throw error
    }


    return result

}


export const updatePostByID = async ({id, author_id, title, content, published}) => {

    const result = await updatePots({id, author_id, title, content, published})

    if (!result) {
        const error = new Error(`No se encontro el post con el id ${id} para actualizar`)
        error.status = 404
        throw error
    }


    return result
}

export const createNewPost = async ({author_id, title, content, published}) => {

    const result = await createPost({author_id, title, content, published})

    if (!result) {
        const error = new Error(`Ocurrio un error al momento de crear el post`)
        error.status = 500
        throw error
    }


    return result
}

export const deletePostByID = async (id) => {
    const result = await deletePost(id)

    if (!result) {
        const error = new Error(`No se encontro el post con el id ${id} para eliminar`)
        error.status = 404
        throw error
    }


    return result
}