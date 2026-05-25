/*
hasing
    same text has different has code (for security reason)
    generate hash code
    verify hash code
*/
import bcrypt from "bcrypt";
let password = "Password@12s3";
let hashedPassowrd = await bcrypt.hash(password, 9);
console.log(hashedPassowrd);
let isValidPassword = await bcrypt.compare(password, hashedPassowrd);
console.log(isValidPassword);

//Password@123 => $2b$10$cLKxfz3qdX1j8v1x8305AuCP/TkeSztoQgGWU.aa1SImf5KtfcC6q
/* 
bcrypt.hash("abc",10)
    here this code convert abc to  hashed code
bcrypt.compare("Password@123", dbPassword);
    this code result either true or false
    if Password@123 is used to make dbPassword it will return true else return false
*/
