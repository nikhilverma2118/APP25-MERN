import express from 'express'
import mongoose from 'mongoose'
const app = express()
app.use(express.json())

const DbConnect = async () => {
    const conn = await mongoose.connect("mongodb://localhost:27017/SMS")
    if (conn) {
        console.log("database is connected...");
    }
}
DbConnect()

const mySchema = mongoose.Schema({
    studentId: { type: String },
    name: { type: String },
    email: { type: String },
    clas: { type: String },
    dob: { type: String },
    contactNumber: { type: String },
})

const myTable = mongoose.model("students", mySchema)

// create data
app.post("/send-data", async (req, res) => {
    const { studentId, name, email, clas, dob, contactNumber } = req.body
    const data = new myTable({ studentId, name, email, clas, dob, contactNumber })
    const result = await data.save()
    res.send(result)
})

// read data
app.get("/get-data", async (req, res) => {
    const data = await myTable.find()
    res.json(data)
})

// delete data
app.delete("/delete-data/:id", async (req, res) => {
    const { id } = req.params
    const result = await myTable.deleteOne({ _id: id })
    res.send(result)
})

// update data
app.put("/update-data/:_id", async (req, res) => {
    const { _id } = req.params
    const { studentId, name, email, clas, dob, contactNumber } = req.body
    const data = await myTable.updateOne({ _id }, { $set: { studentId, name, email, clas, dob, contactNumber } })
    res.send(data)
})

app.listen(9000, () => {
    console.log("server is running...");
})
