import { table1, table2 } from "../model/model.js"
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
                message: "You are registered",
                data: result,
                error: true
            })
        }
    }
    catch (err) {
        res.json({
            success: false,
            code: 500,
            message: "Internal Server Error!",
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
            const MatchPass = await bcrypt.compare(password, data.password)
            if (MatchPass) {
                const payload = { email: data.email }
                const token = jwt.sign(payload, "jwt_secret", { expiresIn: "1h" })
                res.json({
                    success: true,
                    code: 200,
                    message: "Login Successfully.",
                    data: data,
                    token,
                    error: true
                })
            }
            else {
                res.json({
                    success: false,
                    code: 404,
                    message: "Invalid User!",
                    data: "",
                    error: true
                })
            }
        }
        else {
            res.json({
                success: false,
                code: 404,
                message: "Invalid User!",
                data: "",
                error: true
            })
        }
    }
    catch (err) {
        res.json({
            success: false,
            code: 500,
            message: "Internal Server Error!",
            data: "",
            error: true
        })
    }
}

export const postTask = async (req, res) => {
    try {
        const { title, dic, status, priority } = req.body
        const isExist = await table2.findOne({ title })
        if (!isExist) {
            const data = table2({ title, dic, status, priority })
            const result = await data.save()
            res.json({
                success: true,
                code: 200,
                message: "post task Successfull",
                data: result,
                error: false
            })
        }
        else {
            res.json({
                success: false,
                code: 400,
                message: "this post already exist",
                data: result,
                error: true
            })
        }

    }

    catch (err) {
        res.json({
            success: false,
            code: 500,
            message: "Internal Server Error!",
            data: "",
            error: true
        })
    }
}

export const getdata = async (req, res) => {
    try {
        const data = await table2.find()
        if (data) {
            res.json({
                success: true,
                code: 200,
                message: "get all task!",
                data: data,
                error: false
            })
        }
        else {
            res.json({
                success: false,
                code: 400,
                message: "no data found!",
                data: "",
                error: true
            })
        }
    }
    catch (err) {
        res.json({
            success: false,
            code: 500,
            message: "Internal Server Error!",
            data: "",
            error: true
        })
    }
}

export const deleteData = async (req, res) => {
    try {
        const { _id } = req.params
        const data = await table2.deleteOne({ _id })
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

export const putData = async (req, res) => {
    try {
        const { title, dic, status, priority } = req.body
        const { _id } = req.params
        const data = await table2.updateOne({ _id }, { $set: { title, dic, status, priority } })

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
