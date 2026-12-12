import { Router } from "express";
import { getAllAuthors } from "../controllers/authorsController.js";

const authorsRouter = Router()

authorsRouter.get('/authors', getAllAuthors)



export default authorsRouter