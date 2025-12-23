const jwt = require("jsonwebtoken")
require("dotenv").config();
//auth, isStudent , isAdmin


exports.auth = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        let token = null;

        if (req.cookies && req.cookies.token) {
            token = req.cookies.token;
        } else if (authHeader && authHeader.startsWith("Bearer ")) {
            token = authHeader.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token missing",
            });
        }

        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = payload;

        next();
    } 
    catch (error) {
        console.error("AUTH ERROR:", error.message);
        return res.status(400).json({
            success: false,
            message: "Something went wrong",
        });
    }
};



 exports.isStudent = (req,res,next)=>{
    try{
        if(req.user.role !== "student"){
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
        if(req.user.role !== "admin"){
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