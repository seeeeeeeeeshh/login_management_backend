import expressAsyncHandler from "express-async-handler";
// import {
//   createWebUserService,
//   readAllWebUserService,
//   readSpecificWebUserService,
//   updateWebUserService,
//   deleteWebUserService,
// } from "../service/webUserService.js";
import { sendEmail } from "../utils/sendmail.js";
import { WebUser } from "../schema/model.js";
import {
  createWebUserService,
  deleteWebUserService,
  readAllWebUserService,
  readSpecificWebUserService,
  updateWebUserService,
} from "../service/webUserService.js";
import jwt from "jsonwebtoken";
import { secretKey } from "../constant.js";
import bcrypt from "bcrypt";

export let createWebUserController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await createWebUserService(req);
    let infoObj = {
      _id: result._id,
    };

    let expiryInfo = {
      expiresIn: "5d",
    };

    let token = await jwt.sign(infoObj, secretKey, expiryInfo);
    console.log(token);
    await sendEmail({
      from: `Shrish <${WebUser}>`,
      to: req.body.email,
      subject: "Account created",
      html: `<h1>Your account has been created successfully.</h1>
    <a href="http://localhost:5173/verify-email?token=${token}">
      http://localhost:5173/verify-email?token=${token}
    </a>`,
    });

    res.status(201).json({
      success: true,
      message: "WebUser created successfully",
      result: result,
    });
  }
);

export const verifyEmail = expressAsyncHandler(async (req, res, next) => {
  let tokenString = req.headers.authorization;
  let tokenArray = tokenString.split(" ");
  let token = tokenArray[1];
  let infoObj = await jwt.verify(token, secretKey);
  let userId = infoObj._id;
  let result = await WebUser.findByIdAndUpdate(
    userId,
    {
      isVerifiedEmail: true,
    },
    {
      new: true,
    }
  );
  console.log(infoObj.id);
  res.status(200).json({
    success: true,
    message: "WebUser verified successfully",
  });
});

export const loginUser = expressAsyncHandler(async (req, res, next) => {
  let email = req.body.email;
  let password = req.body.password;

  let user = await WebUser.findOne({ email: email });
  if (user) {
    if (user.isVerifiedEmail) {
      if (await bcrypt.compare(password, user.password)) {
        let infoObj = {
          _id: user._id,
        };

        let expiryInfo = {
          expiresIn: "365d",
        };
        let token = await jwt.sign(infoObj, secretKey, expiryInfo);
        res.json({
          success: true,
          message: "user login successful",
          data: user,
          token: token,
        });
      } else {
        throw new Error("Credentials donot match");
      }
    } else {
      throw new Error("credentials does not match");
    }
  } else {
    throw new Error("credentials not found");
  }
});

export const myProfile = expressAsyncHandler(async (req, res, next) => {
  let _id = req._id;
  let result = await WebUser.findById(_id);
  res.status(200).json({
    success: true,
    message: "profile read successfully",
    data: result,
  });
});

export const updateProfile = expressAsyncHandler(async (req, res, next) => {
  let _id = req._id;

  delete req.body.email;
  delete req.body.password;
  console.log(req.body);
  let result = await WebUser.findByIdAndUpdate(_id, req.body, {
    new: true,
  });
  res.status(201).json({
    success: true,
    message: "profile updated successfully",
    data: result,
  });
});

export const updatePassword = expressAsyncHandler(async (req, res, next) => {
  let _id = req._id;
  let oldPassword = req.body.oldPassword;
  let newPassword = req.body.newPassword;

  let data = await WebUser.findById(_id);
  let hashedPassword = data.password;
  if (await bcrypt.compare(oldPassword, hashedPassword)) {
    let newHashPassword = await bcrypt.hash(newPassword, 10);

    let result = await WebUser.findByIdAndUpdate(
      _id,
      {
        password: newHashPassword,
      },
      { new: true }
    );
    res.status(201).json({
      success: true,
      message: "Password updated successfully",
      result: result,
    });
  } else {
    throw new Error("credentials donot match");
  }
});

export let readAllWebUserController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await WebUser.find({});
    res.status(200).json({
      success: true,
      message: "All WebUsers read successfully",
      result: result,
    });
  }
);
export let readSpecificWebUserController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await readSpecificWebUserService(req);
    res.status(200).json({
      success: true,
      message: "WebUser read successfully",
      result: result,
    });
  }
);
export let updateSpecificWebUserController = expressAsyncHandler(
  async (req, res, next) => {
    delete req.body.email;
    delete req.body.password;
    let result = await WebUser.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.status(201).json({
      success: true,
      message: "User updated successfully",
      data: result,
    });
  }
);

export let deleteSpecificWebUserController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await WebUser.findByIdAndDelete(req.params.id);
    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: result,
    });
  }
);

export const forgotPassword = expressAsyncHandler(async (req, res, next) => {
  let email = req.body.email;
  let result = await WebUser.findOne({ email: email });
  if (result) {
    let infoObj = {
      _id: result._id,
    };

    let expiryInfo = {
      expiresIn: "5d",
    };

    let token = jwt.sign(infoObj, secretKey, expiryInfo);
    //send mail
    await sendEmail({
      from: `Shrish <${WebUser}>`,
      to: email,
      subject: "Reset Password",
      html: `<h1>Please click on the given link to reset your password</h1>
    <a href="http://localhost:5173/reset-password?token=${token}">
      http://localhost:5173/reset-password?token=${token}
    </a>`,
    });
    res.status(200).json({
      success: true,
      message: "Password reset link has been sent to the email address",
    });
  } else {
    throw new Error("email does not exist");
  }
});

export const resetPassword = expressAsyncHandler(async (req, res, next) => {
  let hashPassword = await bcrypt.hash(req.body.password,10)

  let result = await WebUser.findByIdAndUpdate(req._id,{password: hashPassword},{
    new:true
  })
  
  res.status(201).json({
    success: true,
    message: "passsword reset successfully"
  })
});

export let updateWebUserController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await updateWebUserService(req);
    res.status(200).json({
      success: true,
      message: "WebUser updated successfully",
      result: result,
    });
  }
);
export let deleteWebUserController = expressAsyncHandler(
  async (req, res, next) => {
    let result = await deleteWebUserService(req);
    res.status(200).json({
      success: true,
      message: "WebUser deleted successfully",
      result: result,
    });
  }
);
