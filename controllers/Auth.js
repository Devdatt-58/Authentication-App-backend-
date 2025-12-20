const bcrypt =require("bcrypt");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
require("dotenv").config();
//signup route handler
exports.signup= async(req,res)=>{
    try{
        //get data
        const {name,email,password,role}=req.body;
        //check if user already exists
        const existingUser = await User.findOne({email});

        if(existingUser){
            return res.status(400).json({
                success:false,
                message:'user already exists'
            });
        }

        //secure password
        let hashedPassword;
        try{
            hashedPassword=await bcrypt.hash(password,10);
        }
        catch(err){
            return res.status(500).json({
                success:false,
                message:"error in hashing password"
            });
        }
        //create entry for the user
        const user = await User.create({
            name,email,password:hashedPassword,role
        })

        return res.status(200).json({
            success:true,
            message:'user created successfully',
        }); 
    }
    catch(error){
        console.error(error);
        return res.status(500).json({
            success:false,
            message:'user cannot be registered'
        });
    }
}


//sign in

exports.signin = async (req,res)=>{
    try{
        //fetch email and password
        const {email,password}=req.body;
        //check if email and password both are entered 
        if(!email || !password){
            return res.status(500).json({
                success:false,
                message:"please enter both email and password "
            });
        }
        //verify if the email and password exists 
        let user = await User.findOne({email});
        if(!user){
            return res.status(400).json({
                success:false,
                message:"User is not registered"
            });
        }

        const payload = {
            email:user.email,
            id : user._id,
            role:user.role,
        }
        //verify password and generate a jwt token
         if(await bcrypt.compare(password,user.password)){
            //token create
            let token = jwt.sign(payload,process.env.JWT_SECRET,{
                expiresIn:"2h",
            });
            
            user = user.toObject();
            user.token=token;
            user.password=undefined;

            const options = {
                expires:new Date(Date.now()+3*24*60*60*1000),
                httpOnly:true, //so that it can be accessed only on the server side
            }

            res.cookie("token",token,options).status(200).json({
                success:true,
                token,
                user,
                message:"user signed in successfully"
            })
         }
         else{
            return res.status(403).json({
                success:false,
                message:"please enter correct password"
            });
         }

    }
    catch(error){
        console.error(error);
        return res.status(500).json({
            success:false,
            message:"signin failed ,internal server error"
        });
    }
}

