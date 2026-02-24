import { model1 } from "../model/model.js"


export const create = async (req, res) => {
    try {
        const { name, email, branch } = req.body
        const { profile } = req.files
        const isExist = await model1.findOne({ email })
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
            profile.mv('./upload/' + profile.name, (err) => {
                if (err) {
                    return res.send(err)
                }
            })

            const data = new model1({ name, email, branch, profile: profile.name })
            const result = await data.save()
            res.send({
                success: true,
                code: 200,
                message: "User Created!",
                data: result,
                error: false
            })
        }
    }
    catch (err) {
        res.send({
            success: false,
            code: 500,
            message: "Internal Server Error!",
            data: "",
            error: true
        })
    }

}

export const getData = async (req, res) => {
    try {
        const data = await model1.find()
        res.send({
            success: true,
            code: 200,
            message: "Get All Data!",
            data: data,
            error: false
        })
    }
    catch (err) {
        res.send({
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
        const data = await model1.deleteOne({ _id })
        res.send({
            success: true,
            code: 200,
            message: "Data Deleted!",
            data: data,
            error: false
        })
    }
    catch (err) {
        res.send({
            success: false,
            code: 500,
            message: "Internal Server Error!",
            data: "",
            error: true
        })
    }

}

export const updateData = async (req, res) => {
    try {
        const { name, email, branch } = req.body
        const { _id } = req.params

        let updateObj = { name, email, branch }

        // file aayi ho tabhi handle karo
        if (req.files && req.files.profile) {
            const profile = req.files.profile
            const fileName = Date.now() + "_" + profile.name
            profile.mv('./upload/' + fileName)
            updateObj.profile = fileName
        }

        await model1.updateOne({ _id }, { $set: updateObj })

        res.send({ success: true, message: "Data Updated.." })
    } catch (err) {
        res.send({ success: false, message: "Internal Server Error!" })
    }
}
