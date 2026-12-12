import { Router } from "express";
import authorsRouter from "./authorsRoutes.js";

const router = Router()

router.use('/', authorsRouter)

export default router
