import { Router } from "express"
import {registerData,loginData} from '../controller/controller.js'
const router=Router()

router.post("/register",registerData)
router.post("/login",loginData)


export default router