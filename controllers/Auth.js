const bcrypt =require("bcrypt");
const User = require("../models/User");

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


