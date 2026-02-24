import mongoose from "mongoose";


const mySchema = mongoose.Schema({
    name: { type: String },
    email: { type: String },
    password: { type: String }
})

export const table1 = mongoose.model("registerUser", mySchema)

const mySchema2 = mongoose.Schema({
    title: { type: String },
    dic: { type: String },
    status: { type: String },
    priority: { type: String }

})

export const table2 = mongoose.model("postTask", mySchema2)