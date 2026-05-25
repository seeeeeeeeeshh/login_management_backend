import { WebUser } from "../schema/model.js";
import bcrypt from "bcrypt";

export const createWebUserService = async(req) => {
    let data = req.body
    let hashedPassword = await bcrypt.hash(data.password, 10);
    data = {
        ...data,
        isVerifiedEmail: false,
        password: hashedPassword
    }
    return await WebUser.create(data);
}

export const readAllWebUserService = async(req) => {
    return await WebUser.find({})
}

export const readSpecificWebUserService = async(req) => {
    return await WebUser.findById(req.params.id)
}

export const updateWebUserService = async(req) => {
    return await WebUser.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
      });
}

export const deleteWebUserService = async(req) => {
    return await WebUser.findByIdAndDelete(req.params.id)
}