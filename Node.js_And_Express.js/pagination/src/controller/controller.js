import { userModel } from "../model/model.js"

export const getData = async (req, res) => {
    const { page = 1, limit = 1, sort = 'name', sortBy = 'DESC', name } = req.query
    const skip = (page - 1) * limit
    const order = sortBy === 'DESC' ? -1 : 1
    const search = { name: { $regex: name, $options: "i" } }
    const result = await userModel.find(search).limit(limit).skip(skip).sort({ [sort]: order })
    const count = await userModel.countDocuments(search)
    const totalPage = Math.ceil(count / limit)
    const finalresult = ({
        page, limit, count, totalPage, result
    })

    res.json({
        success: true,
        code: 200,
        message: "Get Data Successfull..",
        data: finalresult,
        error: false
    })
}

// export const getPracData = async (req, res) => {
//     const { page = 1, limit = 10, sort = 'name', sortBy = 'DESC', name } = req.query
//     const skip = (page - 1) * limit
//     const order = sortBy == 'DESC' ? -1 : 1
//     const search = { name: { $regex: name, $options: 'i' } }
//     const data = await userModel.find(search).limit(limit).skip(skip).sort({ [sort]: order })
//     const count = await userModel.countDocuments(search)
//     const totalpage = Math.ceil(count / limit)
//     const finalResult = {
//         page, limit, count, totalpage, data
//     }
//     res.send({
//         success: true,
//         code: 200,
//         message: "data get successfuly",
//         finalResult,
//         error: false
//     })

// }



