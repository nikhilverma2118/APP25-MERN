import { table1 } from '../model/model.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body
        const isExist = await table1.findOne({ email })
        if (isExist) {
            res.json({
                success: false,
                code: 400,
                message: "User Already Exist!",
                data: "",
                error: true
            })
        }
        else {
            const hashPassword = await bcrypt.hash(password, 10)
            const data = new table1({ name, email, password: hashPassword })
            const result = await data.save()
            res.json({
                success: true,
                code: 200,
                message: "User Registered..",
                data: result,
                error: false
            })
        }
    }
    catch (error) {
        res.json({
            success: false,
            code: 500,
            message: "Inter Server Error!",
            data: "",
            error: true
        })
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body
        const data = await table1.findOne({ email })
        if (data) {
            const isMatch = await bcrypt.compare(password, data.password)
            if (isMatch) {

                const payload = { email: data.email }
                const token = jwt.sign(payload, "jwt_secret", { expiresIn: "1h" })

                res.json({
                    success: true,
                    code: 200,
                    message: "User login Successfully!",
                    data: data,
                    token,
                    error: false
                })
            }
            else {
                res.json({
                    success: false,
                    code: 404,
                    message: "User Not Found!",
                    data: "",
                    error: true
                })
            }
        }
        else {
            res.json({
                success: false,
                code: 404,
                message: "User Not Found!",
                data: "",
                error: true
            })
        }
    }
    catch (error) {
        res.json({
            success: false,
            code: 500,
            message: "Inter Server Error!",
            data: "",
            error: true
        })
    }
}

//protected controller

export const getData = async (req, res) => {
    try {
        const data = await table1.find()
        res.json({
            success: true,
            code: 200,
            message: "user profile get ",
            data: data,
            error: false
        })

    }
    catch (err) {
        res.json({
            success: false,
            code: 500,
            message: "Inter Server Error!",
            data: "",
            error: true
        })
    }

}

export const putData = async (req, res) => {
    try {
        const { name, email, password } = req.body
        const { _id } = req.params
        const hashPassword = await bcrypt.hash(password, 10)
        const data = await table1.updateOne({ _id }, { $set: { name, email, password: hashPassword } })

        res.json({
            success: true,
            code: 200,
            message: "User Update Successfully..",
            data: data,
            error: false
        })
    }
    catch (err) {
        res.json({
            success: false,
            code: 500,
            message: "Inter Server Error!",
            data: "",
            error: true
        })
    }
}

export const deleteData = async (req, res) => {
    try {
        const { _id } = req.params
        const data = await table1.deleteOne({ _id })
        res.json({
            success: true,
            code: 200,
            message: "User Deleted Successfully..",
            data: data,
            error: false
        })
    }
    catch (err) {
        res.json({
            success: false,
            code: 500,
            message: "Inter Server Error!",
            data: "",
            error: true
        })
    }
}