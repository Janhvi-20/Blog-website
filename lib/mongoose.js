import mongoose from "mongoose";

const connectionToDatbase = async() => {
    try {
        await mongoose.connect(process.env.MongoURL)
        console.log("connect to db")
    }
    catch (err) {
        console.log(err)
    }
}
export default connectionToDatbase;