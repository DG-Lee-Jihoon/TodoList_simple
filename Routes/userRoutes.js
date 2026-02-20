const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");

const User = require("../Models/User");

/* REGISTER USER */
router.post("/register", async (req,res)=>{
  try{
    const hashed = await bcrypt.hash(req.body.password,10);

    const user = new User({
      username:req.body.username,
      password:hashed,
      fullName:req.body.fullName
    });

    await user.save();
    res.send("User created");

  }catch(err){
    res.status(500).send(err.message);
  }
});

module.exports = router;