import {
    getAllAuthors as getAuthors,
    getAuthorByID as authorID
} from "../services/authorsService.js";


export const getAllAuthors = async(req, res, next)=>{
    try{
        const result = await getAuthors()
        
        res.status(200).json({
            suscces:'ok',
            data: result
        })

    }catch(error){
        next(error)
    }
}

export const getAuthorByID = async(req, res, next)=>{
    try{
        const {id} = req.params

        if(!id)
            throw new Error('El id es necesario')

        const result = await authorID(id)

        res.status(200).json({
            success: 'ok',
            data: result
        })

    }catch(error){
        next(error)
    }
}