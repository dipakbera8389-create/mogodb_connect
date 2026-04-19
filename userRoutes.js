const express=require('express')
const router=express.Router()
const model= require('../models/userModel');
const { addUser, listUser, getUserById,updateUser } = require('../controllers/userController');

router.post("/add", addUser)
router.get("/list", listUser)
router.get("/:id", getUserById)
router.put("/:id", updateUser)

module.exports=router