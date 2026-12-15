import { Router } from "express";
import { getAllAuthors, getAuthorByID, updateAuthorByID, createNewAuthor, deleteAuthorByID } from "../controllers/authorsController.js";

const authorsRouter = Router()

authorsRouter.get('/authors', getAllAuthors)
authorsRouter.get('/authors/:id', getAuthorByID)
authorsRouter.put('/authors/:id', updateAuthorByID)
authorsRouter.post('/authors/', createNewAuthor)
authorsRouter.delete('/authors/:id', deleteAuthorByID)


export default authorsRouter