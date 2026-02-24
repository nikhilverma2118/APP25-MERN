import express from 'express';
import { loginController, registerController } from "../controller/controller.js"
const router = express.Router()
import jwt from 'jsonwebtoken'

router.post("/register", registerController)
router.post("/login", loginController)

const AuthMiddleware = (req, res, next) => {  //create a middleware and get toket and virefy the tokey 
    if (!req.headers.authorization) {
        return res.json({
            success: false,
            code: 404,
            message: "Token is Required",
            data: "",
            error: true,
        })
    }

    const rowToken = req.headers.authorization.split(" ")
    const token = rowToken[1]

    jwt.verify(token, "jwt_secret", (err, decode) => {
        if (err) {
            return res.json({
                success: false,
                code: 400,
                message: "Invaild and Expired Token!",
                data: "",
                error: true,
            })
        }
        else {
            req.user = decode
            next()
        }
    })

}

router.post('/create-todo', AuthMiddleware, (req, res) => {
    res.send("good boy ..")
})

export default router;