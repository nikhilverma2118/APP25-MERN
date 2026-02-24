import mongoose from "mongoose";

const userScemal=mongoose.Schema({
    name:{type:String},
    email:{type:String},
    password:{type:String}
})

export const table1=mongoose.model("users",userScemal)