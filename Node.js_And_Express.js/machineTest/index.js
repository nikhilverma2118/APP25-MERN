import express from 'express'
import dbConnect from './config/db.js'
import route from './router/router.js'
const app = express()
const PORT = 9000
app.use(express.json())

dbConnect()

app.use("/api", route)

app.listen(PORT, () => {
    console.log("server is runnign...");
})