import { Schema } from "mongoose";

let userSchema = Schema({
  name: {
    type: String,
    required: [true, "name field is required."],
  },
  email: {
    type: String,
    required: [true, "email field is required."],
  },
  password: {
    type: String,
    required: [true, "password field is required."],
    // validate: {
    //   validator: function(value) {
    //     let myRegex = (/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])(?=.{8,20})$/);
    //     return myRegex.test(value);
    //   },
    //   message: "password must be min 8 characters, max 20 characters, must have at least one upper case, one lower case, one digit, and one special character."
    // }
  },
  phoneNumber: {
    type: String,
    required: [true, "phoneNumber field is required."],
        validate: (value) => {
      if (value.length !== 10) {
        throw new Error("phoneNumber must be exact 10 characters long");
      }
      if (value.startsWith("97") || value.startsWith("98")) {
      } else {
        throw new Error("phone Number must start with either 97 or 98");
      }
    }
  },
  gender: {
    type: String,
    required: [true, "gender field is required."],
  },
});

userSchema.virtual("id").get(function () {
  return this._id;
});

// Ensure virtual fields are serialized in JSON output and exclude _id
userSchema.set("toJSON", {
  virtuals: true,
  transform: function (doc, ret, options) {
    delete ret._id;
    return ret;
  },
});

export default userSchema;
