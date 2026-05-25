import { Router } from "express";

import { Product } from "../schema/model.js";
// import Joi from "joi";
// import validation from "../middleware/validation.js";
// import productValidation from "../validation/productValidation.js";
import {
  createProductController,
  deleteProductController,
  readAllProductController,
  readSpecificProductController,
  updateProductController,
} from "../controller/productController.js";

const productRouter = Router();

//ask
productRouter
  .route("/product")
  .post(createProductController) //validation(productValidation),
  .get(readAllProductController);

productRouter
  .route("/product/:id")
  .get(readSpecificProductController)
  .patch(updateProductController)
  .delete(deleteProductController);

export default productRouter;
