import { Router } from "express";
import { loginUser, registerUser } from "../controllers/users.js";
import users from "../models/users.js";

const usersRouter = Router();

usersRouter.post("/register", registerUser);
usersRouter.post("/login", loginUser);

export default usersRouter;
