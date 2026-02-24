import express from 'express'
import dbConnect from './dbConnect/db.js'
import router from './router/router.js';
const app=express()
app.use(express.json())
const PORT=9000;

dbConnect()
app.use("/api",router)


app.listen(PORT,()=>{
    console.log("server is running.........");
})