import expressAsyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";
import { secretKey } from "../constant.js";

let isAuthenticated = expressAsyncHandler(async (req, res, next) => {
  // get token from postman
  let tokenString = req.headers.authorization;
  let token = tokenString.split(" ")[1];

  //verify token
  let user = await jwt.verify(token, secretKey);
  req._id = user._id;
  next()
});

export default isAuthenticated;
