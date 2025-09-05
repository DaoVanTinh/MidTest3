import userModel from "../models/users.js";
import joi from "joi";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
  const { userName, email, password } = req.body;
  const userSchema = joi.object({
    userName: joi.string().required().messages({
      "string.empty": "Ten khong duoc de trong",
    }),
    email: joi.string().email().required(),
    password: joi.string().min(8).max(16).required().messages({
      "string.min": "Mat khau phai nhieu hon 8 ky tu",
      "string.max": "Mat khau phai it hon 16 ky tu",
      "string.empty": "Mat khau khong duoc de trong",
    }),
  });
  try {
    const isValid = userSchema.validate(req.body);
    if (isValid.error) {
      return res
        .status(400)
        .json({ message: isValid.error.details[0].message });
    }
    const isExistEmail = await userModel.findOne({ email });
    if (isExistEmail) {
      return res.status(400).json({ message: "Email da ton tai" });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await userModel.create({
      userName,
      email,
      password: hashedPassword,
      isSuccess: true,
    });
    res.status(201).json({
      message: "Tao tai khoan thanh cong",
      user,
      isSuccess: true,
    });
  } catch (error) {
    res.status(500).json({ message: "Loi server", error: error.message });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const isExistEmail = await userModel.findOne({ email });
    if (!isExistEmail) {
      return res
        .status(400)
        .json({ message: "Email hoac mat khau khong chinh xac" });
    }

    const isMatch = await bcrypt.compare(password, isExistEmail.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ message: "Email hoac mat khau khong chinh xac" });
    }
    const token = jwt.sign({ id: isExistEmail._id }, "Hehelolo123@", {
      expiresIn: "1h",
    });

    res.status(200).json({
      message: "Dang nhap thanh cong",
      isSuccess: true,
      userName: isExistEmail.userName,
      token,
    });
  } catch (error) {
    res.status(500).json({ message: "Loi server", error: error.message });
  }
};
