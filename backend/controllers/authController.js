const userModel=require("../models/user.model");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");
const sendEmail=require("../utils/sendEmail");
const generateToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"30d"});
}
const registerUser=async (req,res)=>{
    try{
        const {name,email,password}=req.body;
        const existingUser=await userModel.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"User already exists"})
        }
        //hash Password
        const salt=await bcrypt.genSalt(10);
        const hashedPassword= await bcrypt.hash(password,salt)
        const user=await userModel.create({name,email,password:hashedPassword});
        //otp generation and sending email
        if(user){
            const otp=Math.floor(100000+Math.random()*900000).toString();
            const message = `Your verification code is ${otp}. It is valid for 10 minutes. Please do not share this code with anyone.`;
            //send email
            await sendEmail(email,"OTP Verification",message);
        }
        return res.status(201).json({message:"User registered successfully", user:{
            id:user._id,
            name:user.name,
            email:user.email,
            role:user.role,
            token:generateToken(user._id)
        }})

    }
    catch(err){
        console.log(err);
        return res.status(500).json({message:"Internal server error"})
    }
}
const loginUser=async (req,res)=>{
    const {email,password}=req.body;
    try{
        const user=await userModel.findOne({email});
        if(user && await bcrypt.compare(password,user.password)){
            res.status(200).json({message:"User logged in successfully", user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role,
                token:generateToken(user._id)
            }})
        }
        else{
            res.status(401).json({message:"Invalid email or password"})
        }
    }
    catch(err){
        console.log(err);
        return res.status(500).json({message:"Internal server error"});
    }
}
const getUser=async (req,res)=>{
    try{
        const user=await userModel.find({}).select("-password");
        res.json(user)
    }
    catch(err){
        res.status(500).json({message:"Internal server error"})
    }
}
module.exports={loginUser,registerUser,getUser}