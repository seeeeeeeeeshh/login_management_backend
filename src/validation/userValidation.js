import Joi from "joi";

let userValidation = Joi.object()
  .keys({
    name: Joi.string().required().min(2).max(10).message({
      "any.required": "name is required",
    }),
    email: Joi.string()
      .required()
      .custom((value, msg) => {
        let validEmail = value.match(
          /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
        );
        if (validEmail) {
          return true;
        } else {
          return msg.message("email is invalid");
        }
      }),
    password: Joi.string()
      .required()
      // .custom((value, msg) => {
      //   let isValidPassWord = value.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/);
      //   if (isValidPassWord) {
      //     return true;
      //   } else {
      //     return msg.message(
      //       "password must be min 8 character ,max 20 character, must have at least one upper case, must have at least on special character and must have at least one lowercase."
      //     );
      //   }
      // })
      ,
    phoneNumber: Joi.number().required(),
    gender: Joi.string().required().valid("male", "female"),
  })
  .unknown(true);

export default userValidation;
