import { userModel } from "../model/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

export const registerController = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const isExist = await userModel.findOne({ email });
    if (isExist) {
      res.json({
        success: false,
        code: 400,
        message: "User Already Exists.",
        data: isExist,
        error: true,
      });
    } else {
      const hashPassword = await bcrypt.hash(password, 10);
      const data = new userModel({ name, email, password: hashPassword });
      const result = await data.save();
      res.json({
        success: true,
        code: 200,
        message: "User Register Successfully!",
        data: result,
        error: false,
      });
    }
  } catch (err) {
    res.json({
      success: false,
      code: 500,
      message: "Internal Server Error.",
      data: [],
      error: true,
    });
  }
};

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const data = await userModel.findOne({ email });
    if (data) {
      const isMatch = await bcrypt.compare(password, data.password);
      if (isMatch) {
        const payload = { email: data.email };  //check a email then
        const token = jwt.sign(payload, "jwt_secret", { expiresIn: "1h" });  //create  token and after login send the token of usre 
        res.json({
          success: true,
          code: 200,
          message: "Login Successfully ! ",
          data: data,
          token,
          error: false,
        });
      } else {
        res.json({
          success: false,
          code: 400,
          message: "Invalid Credentials login failed! ",
          data: "",
          error: true,
        });
      }
    } else {
      res.json({
        success: false,
        code: 404,
        message: "User Not Found",
        data: "",
        error: true,
      });
    }
  } catch (error) {
    res.json({
      success: false,
      code: 500,
      message: "Internal Server Error",
      data: "",
      error: true,
    });
  }
};
