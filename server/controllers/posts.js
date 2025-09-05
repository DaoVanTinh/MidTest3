import { message } from "antd";
import postsModel from "../models/posts.js";
import Joi from "joi";

export const createPost = async (req, res) => {
  try {
    console.log("body", req.body);
    const { content } = req.body;

    const newPost = await postsModel.create({
      content,
      userId: req.user._id,
    });
    return res.status(201).json({
      message: "Tao bai dang thanh cong",
      contentL: newPost,
      isSuccess: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Tao bai dang that bai",
      error,
    });
  }
};

export const getPosts = async (req, res) => {
  try {
    const posts = await postsModel
      .find({ userId: req.userId })
      .populate("userId", "email");

    res.status(200).json({
      isSuccess: true,
      data: posts,
    });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server", error });
  }
};
