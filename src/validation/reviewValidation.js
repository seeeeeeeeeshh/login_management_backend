import Joi from "joi";

let reviewValidation = Joi.object().keys({
  user: Joi.string().required(),
  product: Joi.string().required(),
  description: Joi.string(),
});

export default reviewValidation;
