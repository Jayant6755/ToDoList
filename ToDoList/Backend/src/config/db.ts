import mongoose from "mongoose";



const connectDB = async () =>{
    try{
        const conn = await mongoose.connect(process.env.Mongodb_URI as string);
        console.log(`MongoDB Connected Successfully`);
    }catch(error){
        console.error(`MongoDB Connection Error: ${error}`);
        process.exit(1); // Exit the process with an error code
    }
};
export default connectDB;