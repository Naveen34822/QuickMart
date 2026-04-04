import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDb from "./config/db.js"
dotenv.config()

connectDb();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/',(req, res) =>{
    res.json({
        message: '⚡ Quickmart API is running!',
        status:'OK'
    })
})

app.use((req,res)=>{
    res.status(404).json({message : '❌Route not found'})
})

const PORT = process.env.PORT || 5000

app.listen(PORT , ()=>{
    console.log(`Server is running on ${process.env.PORT}`)
})