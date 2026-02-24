import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    name: String,
    age: String,
    email: String,
})

export const userModel = mongoose.model('pagination', userSchema)