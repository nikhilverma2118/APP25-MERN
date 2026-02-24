import mongoose from "mongoose";


const dbConnect = () => {
    const conn = mongoose.connect("mongodb://localhost:27017/mc")
    if (conn) {
        console.log("databse is connected..");
    }
}

export default dbConnect