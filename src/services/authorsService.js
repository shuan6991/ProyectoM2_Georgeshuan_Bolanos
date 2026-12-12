import {
    getAllAuthors as getAuthors
} from "../models/authorsModel.js";


export const getAllAuthors = async()=>{
    const result = await getAuthors()

    if(result.length === 0 ){
        const error = new Error
        error.status= 404
        throw error
    }

    return result
}