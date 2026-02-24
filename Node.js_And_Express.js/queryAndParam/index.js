import express from 'express'
const app = express()
app.use(express.json())


//use param
app.delete("/user-delete/:id", (req, res) => {
    const { id } = req.params
    res.json({ id })
})

//use query string
app.get("/user-update", (req, res) => {
    const { name, age } = req.query
    res.json({ name, age })
})

app.listen(9000, () => {
    console.log("server is running....");
})