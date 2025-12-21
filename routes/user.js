const express = require("express");
const router = express.Router();

const {signin,signup} = require ('../controllers/Auth')
const {auth,isStudent,isAdmin} = require('../middlewares/auth')

router.post("/signin",signin);
router.post("/signup",signup);


//protected routes

router.get("/test",auth,(req,res)=>{
    return res.status(200).json({
        success:true,
        message:"welcome to the protected route"
    });
});

router.get("/Student",auth,isStudent,(req,res)=>{
    return res.status(200).json({
        success:true,
        message:"welcome to the protected route of student"
    });
})

router.get("/Admin",auth,isAdmin,(req,res)=>{
    return res.status(200).json({
        success:true,
        message:"welcome to the protected route of student"
    });
})


module.exports= router; 