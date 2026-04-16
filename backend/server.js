import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDb from "./config/db.js"
import productRoutes from "./routes/productRoutes.js"
import { v2 as cloudinary } from 'cloudinary';
dotenv.config()

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
api_key: process.env.CLOUDINARY_API_KEY,
api_secret: process.env.CLOUDINARY_API_SECRET

});
connectDb();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/products', productRoutes)

app.get('/',(req, res) =>{
    res.json({
        message: '⚡ Quickmart API is running!',
        status:'OK'
    })
})

app.use((req,res)=>{
    res.status(404).json({message : '❌Route not found'})
})

const PORT = process.env.PORT || 8000

app.listen(PORT , ()=>{
    console.log(`🚀 Server is running on http://localhost:${PORT}`)
})