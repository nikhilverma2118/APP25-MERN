import { Router } from "express";
import { create, getData, deleteData, updateData } from "../controller/controller.js";

const router = Router()


router.post("/create", create)
router.get("/get-data", getData)
router.delete("/delete-data/:_id", deleteData)
router.put("/update-data/:_id", updateData)


export default router