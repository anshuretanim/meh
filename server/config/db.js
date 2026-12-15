import mongoose from "mongoose";

export const connectDB = async()=>{
    const mongURI = process.env.MONGODB_URI;
    if(!mongURI){
        console.error("MongoDB_URI not present")
        process.exit(1)
    }
    try{
        mongoose.connection.on('connected', ()=>{
            console.log("DB connected.")
        })
        await mongoose.connect(mongURI)
    }catch(error){
        console.error("DB connection failed.")
        process.exit(1)
    }
}