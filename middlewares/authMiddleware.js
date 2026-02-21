import dotenv from "dotenv";
dotenv.config();
import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET; 


function AuthMiddlware(req, res, next) {
    const headers = req.headers;
    const authorization = headers["authorization"];
    const token = authorization && authorization.split(" ")[1];

   if(!token) {
    res.status(401).json({
        message: "UNAUTHORIZED REQUEST"
    });
   } else {
        jwt.verify(token, JWT_SECRET, (error, decodedString) => {
            if(error) {
                console.log("error", error);
                res.status(401).json({
                    error,
                    message: "INVALID TOKEN PROVIDED"
                })
            } else {
                req.isOrganizer = decodedString.isOrganizer;
                req.email = decodedString.email;
                next();
            }
        })

   }
}

export default AuthMiddlware;