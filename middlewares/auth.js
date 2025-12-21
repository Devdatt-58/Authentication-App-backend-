const jwt = require("jsonwebtoken")
require("dotenv").config();
//auth, isStudent , isAdmin

exports.auth =(req,res,next)=>{
    try{ 
        //fetch the token
        const token =req.body.token;
        //if token cannot be fetched 
        if(!token){
            return res.status(401).json({
                success:false,
                message:"token missing"
            })
        }

        //if token exits then verify if the token is correct
        try{
            const decode=jwt.verify(token,process.env.JWT_SECRET)

            req.user= decode;
            console.log(decode);
        }
        catch(error){
           return res.status(401).json({
                success:false,
                message:"token is invalid"
            });
        }
        next();

    }
    catch(error){
        return res.status(400).json({
            success:false,
            message:"Something went wrong"
        })
    }
}


 exports.isStudent = (req,res,next)=>{
    try{
        if(req.user.role !== "Student"){
            return res.status(401).json({
                success:false,
                message:"This is the protected route for student"
            });
        }
        next();
    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:"user role cannot be verified"

        })
    }
 }


exports.isAdmin = (req,res,next)=>{
    try{
        if(req.user.role !== "Admin"){
            return res.status(401).json({
                success:false,
                message:"This is the protected route for Admin"
            });
        }
        next();
    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:"user role cannot be verified"

        });
    }
 }