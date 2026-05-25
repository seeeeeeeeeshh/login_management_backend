import { Schema } from "mongoose";

let productSchema = Schema({
  name: {
    type: String,
    required: [true,"name field is required."]
  },
  price: {
    type: Number,
    required: [true,"price field is required."],
  },
  quantity: {
    type: Number,
    required: [true,"quantity field is required."]
  },
  description: {
    type: String,
  },
  productImage: {
    type: String,
  },
});

productSchema.virtual("id").get(function () {
  return this._id;
});

// Ensure virtual fields are serialized in JSON output and exclude _id
productSchema.set("toJSON", {
  virtuals: true,
  transform: function (doc, ret, options) {
    delete ret._id;
    return ret;
  },
});

export default productSchema;
