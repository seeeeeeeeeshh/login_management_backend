import { Schema } from "mongoose";

let reviewSchema = Schema({
  review: {
    type: Schema.ObjectId,
    required: [true],
    ref:"User"
  },
  product: {
    type: Schema.ObjectId,
    required: [true],
    ref:"Product"
  },
  description: {
    type: String,
    required: [true,"description field is required."]
  },
});

reviewSchema.virtual("id").get(function () {
  return this._id;
});

// Ensure virtual fields are serialized in JSON output and exclude _id
reviewSchema.set("toJSON", {
  virtuals: true,
  transform: function (doc, ret, options) {
    delete ret._id;
    return ret;
  },
});

export default reviewSchema