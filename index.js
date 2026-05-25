import express, { json } from "express";
import { errorMiddleware } from "./src/middleware/errorMiddleware.js";
import connectToMongoDB from "./src/connectTodb/connectToMongoDb.js";
import productRouter from "./src/route/productRoute.js";
import userRouter from "./src/route/userRoute.js";
import reviewRouter from "./src/route/reviewRoute.js";
import { config } from "dotenv";
import cors from "cors";
import fileRouter from "./src/route/fileRoute.js";
import webUserRouter from "./src/route/webUserRoute.js";

let expressApp = express();
expressApp.use(express.static("./public")); //all files are placed in static folder
expressApp.use(json());
expressApp.use(cors());
config();

expressApp.listen(8000, () => {
  console.log("Server is running on port 8000");
});
connectToMongoDB();

expressApp.use(productRouter);
expressApp.use(userRouter);
expressApp.use(reviewRouter);
expressApp.use(fileRouter);
expressApp.use(webUserRouter)
expressApp.use(errorMiddleware);

/*
localhost: 8000/car1.jpeg
*/
