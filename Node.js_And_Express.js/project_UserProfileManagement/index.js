import express from 'express'
import dbConnect from './config/db.js'
import Router from './router/router.js'

const app = express()
const PORT = 9000
app.use(express.json())


dbConnect()

app.use("/api", Router)



app.listen(PORT, () => {
    console.log("server is running....");
})