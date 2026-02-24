 import express from 'express'
 import dbConnect from './dbConnect/db.js'
 import router from './router/router.js';
 const app=express();
 const PORT=9000;
 app.use(express.json())
 dbConnect();
 app.use("/api",router)
 app.listen(PORT,()=>{
    console.log("Server is running........"); 
 })