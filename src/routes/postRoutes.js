import { Router } from "express";
import { getAllpost, getPostByID, updatePostByID, createNewPost, deletePostByID } from "../controllers/postController.js";

const postRouter = Router()

postRouter.get('/post', getAllpost)
postRouter.get('/post/:id', getPostByID)
postRouter.put('/post/:id', updatePostByID)
postRouter.post('/post/', createNewPost)
postRouter.delete('/post/:id', deletePostByID)


export default postRouter