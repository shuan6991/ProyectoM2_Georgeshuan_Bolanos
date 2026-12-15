import {
    getAllAuthors as getAuthors,
    getAuthorByID as authorID,
    updateAuthorByID as updateAuthor,
    deleteAuthorByID as deleteAuthor,
    createNewAuthor as createAuthor
} from "../models/authorsModel.js";


export const getAllAuthors = async () => {
    const result = await getAuthors()

    if (result.length === 0) {
        const error = new Error('No se encontraron autores en la base de datos')
        error.status = 404
        throw error
    }

    return result
}

export const getAuthorByID = async (id) => {
    const result = await authorID(id)

    if (!result) {
        const error = new Error(`No se encontro el autor con el id ${id}`)
        error.status = 404
        throw error
    }


    return result

}


export const updateAuthorByID = async ({ id, name, email, bio }) => {

    const result = await updateAuthor({ id, name, email, bio })

    if (!result) {
        const error = new Error(`No se encontro el autor con el id ${id} para actualizar`)
        error.status = 404
        throw error
    }


    return result
}

export const createNewAuthor = async ({ name, email, bio }) => {

    const result = await createAuthor({ name, email, bio })

    if (!result) {
        const error = new Error(`Ocurrio un error al momento de crear el autor`)
        error.status = 500
        throw error
    }


    return result
}

export const deleteAuthorByID = async (id) => {
    const result = await deleteAuthor(id)

    if (!result) {
        const error = new Error(`No se encontro el autor con el id ${id} para eliminar`)
        error.status = 404
        throw error
    }


    return result
}