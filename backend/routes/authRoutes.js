const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

router.post("/register", async (req,res)=>{
  const {name,email,password} = req.body;

  const exist = await User.findOne({email});
  if(exist) return res.status(400).json("Duplicate Email");

  const hashed = await bcrypt.hash(password,10);

  const user = new User({name,email,password:hashed});
  await user.save();

  res.json("Registered");
});

router.post("/login", async (req,res)=>{
  const {email,password} = req.body;

  const user = await User.findOne({email});
  if(!user) return res.status(400).json("Invalid Login");

  const match = await bcrypt.compare(password,user.password);
  if(!match) return res.status(400).json("Invalid Login");

  const token = jwt.sign({id:user._id}, "secret");

  res.json({token});
});

module.exports = router;