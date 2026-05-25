//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEyMzEyMzQiLCJpYXQiOjE3MjI5MjM1ODksImV4cCI6MTc1NDQ1OTU4OX0.fOtm53P4EoMvjt2q7IDYUy9Grw_PdTMXlUl5v_Wshqk

import jwt from "jsonwebtoken";
import { secretKey } from "./src/constant.js";

let info = {
  id: "1231234",
};

let expiryInfo = {
  expiresIn: "365d",
};

// let token = jwt.sign(info, secretKey, expiryInfo);
// console.log(token);

// verify token
try {
  let v = jwt.verify(
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEyMzEyMzQiLCJpYXQiOjE3MjI5MjM1ODksImV4cCI6MTc1NDQ1OTU4OX0.fOtm53P4EoMvjt2q7IDYUy9Grw_PdTMXlUl5v_Wshqk",
    secretKey
  );
  console.log(v)
} catch (error) {
  console.log(error.message)
}

/*
To verify token
    token must be made from given secretKey,
    token must expire
*/
  
/*
send mail
multer


*/