import postsModel from "../models/posts.js";

export const updatePost = async (req, res) => {
  const postId = req.params.id;
  const { content } = req.body;

  try {
    const post = await postsModel.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Bai dang khong ton tai" });
    }

    if (post.userId.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: "Ban khong phai chu bai dang" });
    }

    if (!content || content.trim() === "") {
      return res.status(400).json({ message: "Noi dung khong duoc de trong" });
    }

    post.content = content;
    post.updatedAt = new Date();

    await post.save();

    return res
      .status(200)
      .json({ message: "Cap nhat bai dang thanh cong", post });
  } catch (error) {
    return res.status(500).json({ message: "Loi server", error });
  }
};
