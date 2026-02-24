import mongoose from "mongoose"

const dbConnect = () => {
    const conn = mongoose.connect("mongodb://localhost:27017/AppData")
    if (conn) {
        console.log("db is connected....");
    }
}

export default dbConnect