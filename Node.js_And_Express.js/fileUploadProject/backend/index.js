import express from 'express'
import 'dotenv/config'
import mongoose from 'mongoose';
import expressFileUpload from 'express-fileupload'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 8000;
app.use(express.json())
app.use(expressFileUpload())
app.use(cors())

// create a database
const DbConnect = async () => {
    const conn = await mongoose.connect("mongodb://localhost:27017/file-handling")
    if (conn) {
        console.log("database is connected..");
    }
}
DbConnect()

// create a model
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    profile: String
})
const UserModel = mongoose.model("user", userSchema)

// create a api and send a file

app.post("/create", async (req, res) => {
    const { name, email, password } = req.body
    const { profile } = req.files
    profile.mv("./upload/" + profile?.name, (err) => {
        if (err) {
            return res.send("something went wrong.")
        }
    })
    const data = new UserModel({ name, email, password, profile: profile.name })
    const result = await data.save()
    res.send(result)
    // res.send("ok")
})

// get a file in database
app.get("/get-file", async (req, res) => {

})


// create a server
app.listen(PORT, () => {
    console.log("server is running..");
})