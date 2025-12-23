const express = require('express');
const app=express();

require('dotenv').config();
const PORT=process.env.PORT || 3000;

//middleware

const cookieParser = require("cookie-parser");
app.use(cookieParser());

app.use(express.json());

require('./config/database').connectWithDb();


//route import krne hai and mount krne hai
const user = require('./routes/user');
app.use("/api/v1",user);

app.listen(PORT,()=>{
    console.log(`server running successfully at port no ${PORT}`)
})

app.get('/',(req,res)=>{
    res.send("<h1>This is Homepage</h1>")
})