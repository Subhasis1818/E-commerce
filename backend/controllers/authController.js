const userModel=require("../models/user.model")
const loginUser=async (req,res)=>{}
const registerUser=async (req,res)=>{
    try{
        const {name,email,password}=req.body;
        const user=await userModel.findOne({email});
        if(user){
            return res.status(400).json({message:"User already exists"})
        }
        const newUser=userModel.create({name,email,password});
        //Todo: Hash the password before saving to database
        //Todo: Generate a JWT token and send it to the client
        //Todo:Otp
        //Todo:Welcome mail
        res.status(201).json({message:"User registered successfully", user:newUser})

    }
    catch(err){
        console.log(err);
        return res.status(500).json({message:"Internal server error"})
    }
}
const logoutUser=async (req,res)=>{}
module.exports={loginUser,registerUser,logoutUser}