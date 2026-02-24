import mongoose from "mongoose";

const Schema1=mongoose.Schema({
    name:{type:String},
    email:{type:String},
    password:{type:String}
})

export const table1=mongoose.model("day2",Schema1)