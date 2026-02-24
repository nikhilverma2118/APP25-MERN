import express from 'express'
import dotenv from 'dotenv/config'
import cors from 'cors'
const app = express()
const PORT = process.env.PORT || 9000;
app.use(cors())
import router from './router/router.js';
import dbConnect from './config/db.js';


dbConnect()

app.use('/api', router)


app.listen(PORT, () => {
    console.log("server is running...");
})