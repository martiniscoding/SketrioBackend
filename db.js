import mongoose from "mongoose"
export const connectToDB= async()=>{
   try{
     const res = await mongoose.connect(process.env.DB_URL)
     console.log(`connected to Database`)
   }
   catch(e){
    console.log(`could not connect to DB ${e.message}`)
   }

}