import { Router } from "express";
import { getAllAuthors, getAuthorByID } from "../controllers/authorsController.js";

const authorsRouter = Router()

authorsRouter.get('/authors', getAllAuthors)
authorsRouter.get('/authors/:id', getAuthorByID)


export default authorsRouter