import express from 'express'
import mongoose, { Schema } from 'mongoose'
const app = express()
app.use(express.json())

const dbConnect = async () => {
    const conn = await mongoose.connect("mongodb://localhost:27017/AppData")
    if (conn) {
        console.log("database is connected..");
    }
}
dbConnect()

const mySchema = new Schema({
    name: { type: String },
    email: { type: String },
    password: { type: String }
})

const myTable = mongoose.model('day1', mySchema)

// post api
app.post("/post-data", async (req, res) => {
    const { name, email, password } = req.body
    const data = new myTable({ name, email, password })
    const result = await data.save()
    res.send({
        data: result,
        status: 200
    })
})

// get api
app.get("/get-data", async (req, res) => {
    const result = await myTable.find()
    res.json(result)
})

// delete api
app.delete("/delete-user/:id", async (req, res) => {
    const { id } = req.params
    const result = await myTable.deleteOne({ _id: id })
    res.send(result)
})

// update api
app.put("/update-data/:_id", async (req, res) => {
    const { _id } = req.params
    const { name, email, password } = req.body
    const updateData = await myTable.updateOne({ _id }, { $set: { name, email, password } })
    res.send(updateData)
})

app.listen(9000, () => {
    console.log("server is running....");
})
