import { Router } from "express";
import upload from "../middleware/upload.js";


const fileRouter = Router();


/*
/file/single => post
    pass file
    store at public(static)
    send link of that file to the res
*/

//ask
fileRouter
.route("/file/single")
.post(upload.single("myFile"),(req, res, next)=>{
    let link = `http://localhost:8000/${req.file.filename}`
    res.json({
        success: true,
        message: `${req.file.originalname} uploaded successfully.`,
        result: link
    })
})


fileRouter.route("/file/multiple").post(upload.array("myFile"),(req, res, next)=>{
    let links = req.files.map((item, i) => {
        return `http://localhost:8000/${item.filename}`
    })
    res.json({
        success: true,
        message: "files uploaded successfully",
        result: links
    })
})

export default fileRouter

/*
upload.single("myFile")
    it stores file coming in myFile to the public
    from postman always send file at myFile field
    add file information to req


upload.array("myFile")
    it stores files coming in myFile to the public
    from postman always send file at myFile field
    add files information to req (req.files)

*/