import {create,getData,deleteData,updateData} from '../controller/controler.js'
import express from 'express'

const router=express.Router()

// create data
router.post("/create-data",create)

// get data
router.get("/get-data",getData)

//delete data
router.delete("/delete-data/:_id",deleteData)

// update data
router.put("/put-data/:_id",updateData)

export default router
