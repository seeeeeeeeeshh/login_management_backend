import { Router } from "express";

import { User } from "../schema/model.js";
// import Joi from "joi";
import validation from "../middleware/validation.js";
import userValidation from "../validation/userValidation.js";
import {
  createUserController,
  deleteUserController,
  readAllUserController,
  readSpecificUserController,
  updateUserController,
} from "../controller/userController.js";

const userRouter = Router();

//ask
userRouter
  .route("/user")
  .post(createUserController) //validation(userValidation),
  .get(readAllUserController);

userRouter
  .route("/user/:id")
  .get(readSpecificUserController)
  .patch(updateUserController)
  .delete(deleteUserController);

export default userRouter;