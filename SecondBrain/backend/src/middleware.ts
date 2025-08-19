import { NextFunction, Request, Response } from "express";
import  jwt from "jsonwebtoken";
const JWT_SECRET = "Shaizan"

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {

    const header = req.headers["authorization"];
    const decode = jwt.verify(header as string,JWT_SECRET)

    if(decode){
        //@ts-ignore
        req.userId = decode.id
        next()
    }else{
        res.status(403).json({
            msg:"You are not loged in"
        })
    }
}   