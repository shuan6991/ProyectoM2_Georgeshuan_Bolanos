import { Router } from "express";
import authorsRouter from "./authorsRoutes.js";
import postRouter from "./postRoutes.js";

const router = Router()

router.use('/', authorsRouter)
router.use('/', postRouter)
export default router
