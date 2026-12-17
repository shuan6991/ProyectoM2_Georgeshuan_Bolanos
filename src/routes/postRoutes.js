import { Router } from "express";
import { getAllpost, getPostByID, updatePostByID, createNewPost, deletePostByID } from "../controllers/postController.js";

const postRouter = Router()

postRouter.get('/posts', getAllpost)
postRouter.get('/posts/:id', getPostByID)
postRouter.put('/posts/:id', updatePostByID)
postRouter.post('/posts/', createNewPost)
postRouter.delete('/posts/:id', deletePostByID)


export default postRouter