import { Router } from "express";
import { createPost, getPosts } from "../controllers/posts.js";
import authentication from "../middlewares/authentication.js";
import { updatePost } from "../controllers/updatepost.js";

const postsRouter = Router();

postsRouter.post("/", authentication, createPost);
postsRouter.put("/:id", authentication, updatePost);
postsRouter.get("/", authentication, getPosts);

export default postsRouter;
