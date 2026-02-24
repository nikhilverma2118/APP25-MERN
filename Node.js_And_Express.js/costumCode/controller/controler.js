import {table1} from '../model/model.js'

// create data
export const create=async (req,res)=>{
   const {name,email,password}=req.body
   const data=new table1({name,email,password})
   const result=await data.save()
   res.send(result)
}

// get data
export const getData=async(req,res)=>{
    const data=await table1.find()
    res.json(data)
}

//delete data
export const deleteData=async(req,res)=>{
    const {_id}=req.params
    res.send({status:200,mess:"delete successfully.."})
}

// update data
export const updateData=async(req,res)=>{
    const {_id}=req.params
    const {name,email,password}=req.body
    const data=await table1.updateOne({_id},{$set:{name,email,password}})
    res.send({
        status:200,
        mes:"update Successfully",
        data
    })
}