const express = require("express");
const cors=require("cors");
const dotenv=require("dotenv");
const connectDb=require("./config/db");
const authRouter=require("./routes/authRoutes");
dotenv.config();
connectDb();

const app=express();
app.get("/",(req,res)=>{
   res.send("Working")
});
app.use("api/auth",authRouter)
app.listen(process.env.PORT,()=>{
    console.log("Server is started")
})
app.use(cors())