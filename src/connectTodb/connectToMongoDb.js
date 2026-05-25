import mongoose from "mongoose"
import { dbURL } from "../constant.js"

const connectToMongoDB = async()=>{
    try {
       await mongoose.connect(`${dbURL}`)
       console.log(`application is connected to databanse successfully at port ${dbURL}`)
    } catch (error) {
        console.log(error.message)
    }
}

export default connectToMongoDB