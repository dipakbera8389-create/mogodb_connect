const express = require('express');
const mongoose = require('mongoose');
const useeRoutes=require('./routes/userRoutes')
const app=express()
app.use(express.json())

require('dotenv').config();

mongoose.connect(process.env.MONGO_URI).then(()=>console.log("Connected MDB")).catch((err)=>console.log(err))

app.use("/api_users", useeRoutes);

const port=process.env.PORT || 3001
app.listen(port,()=>{
    console.log(`running on ${port}`)
})