import mongoose from "mongoose";

const mySchema = mongoose.Schema({
    name: { type: String },
    email: { type: String },
    password: { type: String }
})

export const table1 = mongoose.model("day4", mySchema)