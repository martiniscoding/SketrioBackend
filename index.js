import express from "express"
import dotenv from "dotenv"
import { connectToDB } from "./db.js"
import { authRouter } from "./routes/auth.js"
import cors from "cors"
dotenv.config()
const app = express()
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use(express.json())
app.use("/api",authRouter)


app.get("/h", async(req,res)=>{
    res.send(" <b>helllo</b> ")
})
const PORT=process.env.PORT
app.listen(PORT,async()=>{
     connectToDB()
    console.log(`server started at ${PORT}`)
})