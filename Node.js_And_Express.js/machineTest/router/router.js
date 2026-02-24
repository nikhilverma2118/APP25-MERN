import { Router } from "express";
import { register, login, postTask, getdata, deleteData, putData } from '../controller/controller.js'
import middleware from "../middleware/middleware.js";
const route = Router()

route.post("/register", register)
route.post("/login", login)


route.post("/post-task", middleware, postTask)
route.get("/get-task", middleware, getdata)
route.delete("/delete-data/:_id", middleware, deleteData)
route.put("/put-data/:_id", middleware, putData)







export default route