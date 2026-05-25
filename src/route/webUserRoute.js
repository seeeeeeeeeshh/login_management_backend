import { Router } from "express";

// import { WebUser } from "../schema/model.js";
// // import Joi from "joi";
// import validation from "../middleware/validation.js";
// import webUserValidation from "../validation/webUserValidation.js";
import {
  createWebUserController,
  deleteSpecificWebUserController,
  deleteWebUserController,
  forgotPassword,
  loginUser,
  myProfile,
  readAllWebUserController,
  readSpecificWebUserController,
  resetPassword,
  updatePassword,
  updateProfile,
  updateSpecificWebUserController,
  updateWebUserController,
  verifyEmail,
} from "../controller/webUserController.js";
import { secretKey } from "../constant.js";
import expressAsyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";
import isAuthenticated from "../middleware/isAuthenticated.js";
import authorized from "../middleware/authorized.js";

const webUserRouter = Router();

//ask
webUserRouter
  .route("/web-users")
  .post(createWebUserController) //validation(webUserValidation), 
  .get(isAuthenticated, authorized(["admin","superadmin"]),readAllWebUserController);

webUserRouter.route("/web-users/verify-email").patch(verifyEmail);

webUserRouter.route("/web-users/login").post(loginUser);

webUserRouter.route("/web-users/my-profile").get(isAuthenticated, myProfile)
;

webUserRouter.route("/web-users/update-profile").patch(isAuthenticated, updateProfile)

webUserRouter.route("/web-users/update-password").patch(isAuthenticated,updatePassword)
webUserRouter.route("/web-users/forgot-password").post(forgotPassword)
webUserRouter.route("/web-users/reset-password").patch(isAuthenticated,resetPassword)

webUserRouter
  .route("/web-users/:id")
  .get(isAuthenticated, authorized(["admin","superadmin","customer"]), readSpecificWebUserController) //admin, superadmin
  .patch(isAuthenticated, authorized(["admin","superadmin"]), updateSpecificWebUserController) //admin, superadmin
  .delete(isAuthenticated, authorized(["superadmin"]), deleteSpecificWebUserController) //superadmin
 


export default webUserRouter;
