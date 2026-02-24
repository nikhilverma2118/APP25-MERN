import { Router } from "express";
import { register, login, getData, putData, deleteData } from '../controller/controller.js'
import middleware from "../middleware/middleware.js";
const router = Router()
//public api
router.post("/register", register)
router.post("/login", login)
//protected api
router.get("/get-data", middleware, getData)
router.put("/put-data/:_id", middleware, putData)
router.delete("/delete-data/:_id", middleware, deleteData)

export default router