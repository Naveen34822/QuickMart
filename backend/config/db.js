import mongoose from "mongoose";

const connectDb = async () =>{
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI)
        console.log(`MongoDb Atlas Connected `)
    } catch (error) {
        console.log(`DataBase Connection failed :${error.message}`)
        process.exit(1)
    }
}

export default connectDb