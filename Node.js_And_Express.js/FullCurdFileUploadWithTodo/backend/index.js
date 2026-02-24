import express from 'express'
import dbconnect from './dbConnect/db.js'
import router from './router/router.js'
import fileUpload from 'express-fileupload'
import cors from 'cors'

const app = express()
app.use(express.json())
app.use(fileUpload())
app.use(cors())
const PORT = 9000
app.use('/upload', express.static('upload'))

app.use('/api', router)

dbconnect()


app.listen(PORT, () => {
    console.log("SERVER IS RUNNING..");

})