import express from "express";
import mongoose from "mongoose";
import usersRouter from "./routers/users.js";
import postsRouter from "./routers/posts.js";
import cors from "cors";

mongoose.connect("mongodb://localhost:27017/MidTest3");
const app = express();
app.use(express.json());

app.use(cors());
app.use("/users", usersRouter);
app.use("/posts", postsRouter);

app.listen(8080, () => {
  console.log("Server is running!");
});
