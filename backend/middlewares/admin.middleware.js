const admin=(req,res,next)=>{
    if(req.user && typeof req.user.role === "string" && req.user.role.trim().toLowerCase()==="admin"){
        next();
    }
    else{
        return res.status(401).json({message:"Not authorized as an admin"})
    }
}
module.exports=admin