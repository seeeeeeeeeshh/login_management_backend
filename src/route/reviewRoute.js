import { Router } from "express";

import { Review } from "../schema/model.js";
// import Joi from "joi";
// import validation from "../middleware/validation.js";
// import reviewValidation from "../validation/reviewValidation.js";
import {
  createReviewController,
  deleteReviewController,
  readAllReviewController,
  readSpecificReviewController,
  updateReviewController,
} from "../controller/reviewController.js";

const reviewRouter = Router();

//ask
reviewRouter
  .route("/review")
  .post(createReviewController) //validation(reviewValidation),
  .get(readAllReviewController);

reviewRouter
  .route("/review/:id")
  .get(readSpecificReviewController)
  .patch(updateReviewController)
  .delete(deleteReviewController);

export default reviewRouter;