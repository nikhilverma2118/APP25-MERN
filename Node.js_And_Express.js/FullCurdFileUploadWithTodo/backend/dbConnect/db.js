import mongoose from "mongoose";

const dbconnect = () => {
    const conn = mongoose.connect('mongodb://localhost:27017/practice')
    if (conn) {
        console.log("db is connected");
    }
}
export default dbconnect