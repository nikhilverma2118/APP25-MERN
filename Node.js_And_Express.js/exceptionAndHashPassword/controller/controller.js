import { response } from 'express'
import { table1 } from '../model/model.js'
import bcrypt from 'bcrypt'

export const registerData = async (req, res) => {
    try {
        const { name, email, password } = req.body
        const isExist = await table1.findOne({ email })
        if (isExist) {
            res.send({
                success: false,
                code: 409,
                message: "User Already Exist!",
                data: "",
                error: true
            })
        }
        else {
            const hashPassword = await bcrypt.hash(password, 10)
            const data = new table1({ name, email, password: hashPassword })
            const result = await data.save()
            res.send({
                success: true,
                code: 200,
                message: "user Registerd",
                data: result,
                error: false
            })
        }

    }
    catch (error) {
        res.send({
            success: false,
            code: 400,
            message: "Inter Server Error!",
            data: "",
            error: true
        })
    }
}


export const loginData = async (req, res) => {

    try {
        const { email, password } = req.body
        const data = await table1.findOne({ email })
        if (data) {
            // res.json({
            //     success: true,
            //     code: 200,
            //     message: "user Login Successfully !",
            //     data: data,
            //     error: false
            // })
            const isMatch = await bcrypt.compare(password, data.password)
            if (isMatch) {
                res.json({
                    success: true,
                    code: 200,
                    message: "Login Successfully...",
                    data: data,
                    error: false
                })
            }
            else {
                res.json({
                    success: false,
                    code: 400,
                    message: "user is not Exist!",
                    data: "",
                    error: true
                })
            }
        }
        else {
            res.json({
                success: false,
                code: 400,
                message: "user not Exist Please First is Register !",
                data: "",
                error: true
            })
        }

    }
    catch (error) {
        res.send({
            success: false,
            code: 500,
            message: "Internal Server Error!",
            data: "",
            error: true
        })
    }
}
