import mongoose from "mongoose";

const schema1 = mongoose.Schema({
    name: String,
    email: String,
    branch: String,
    profile: String,
})

export const model1 = mongoose.model('day3', schema1)