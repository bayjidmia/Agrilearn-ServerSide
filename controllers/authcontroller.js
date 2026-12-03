import e from "express";
import User from "../models/user.model.js";

export const saveuser = async (req, res, next) => {
  try {
    // 🔥 verify Firebase token

    const { email, name, role } = req.body;

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        email,
        name,
        role,
      });
    } else {
      res.send({
        success: false,
        message: "User already exists",
      });
    }

    res.json({
      success: true,
      message: "User authenticated",
      user,
    });
  } catch (err) {
    next(err);
  }
};

export const getUser = async (req, res) => {
  try {
    const users = await User.find();
    res.json({
      success: true,
      users,
    });
  } catch (err) {
    next(err);
  }
};
