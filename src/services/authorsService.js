import {
    getAllAuthors as getAuthors,
    getAuthorByID as authorID
} from "../models/authorsModel.js";


export const getAllAuthors = async()=>{
    const result = await getAuthors()

    if(result.length === 0 ){
        const error = new Error('No se encontraron autores en la base de datos')
        error.status= 404
        throw error
    }

    return result
}

export const getAuthorByID = async(id)=>{
    const result = await authorID(id)

    if(!result){
        const error = new Error(`No se encontro el autor con el id ${id}`)
        error.status = 404
        throw error
    }


    return result

}