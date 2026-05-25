import Joi from "joi";

let productValidation = Joi.object().keys({
  name: Joi.string().required(),
  price: Joi.number().required(),
  quantity: Joi.string().required(),
  description: Joi.string(),
  productImage: Joi.string()
});

export default productValidation;
