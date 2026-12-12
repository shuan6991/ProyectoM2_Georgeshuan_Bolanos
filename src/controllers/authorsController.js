import {
    getAllAuthors as getAuthors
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