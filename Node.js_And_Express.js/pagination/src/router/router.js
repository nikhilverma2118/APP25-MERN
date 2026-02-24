import express from "express";
import { getData,getPracData } from "../controller/controller.js";
const router = express.Router()


router.get('/data', getData)
router.get('/get-prac-data', getPracData)

export default router