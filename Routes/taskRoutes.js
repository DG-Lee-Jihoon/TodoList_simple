const express = require("express");
const router = express.Router();

const Task = require("../Models/Task.js");
const User = require("../Models/User.js");

/* CREATE TASK */
router.post("/", async(req,res)=>{
  const task = new Task({
    title:req.body.title,
    user:req.body.userId
  });

  await task.save();
  res.send(task);
});

/* GET ALL TASK */
router.get("/", async(req,res)=>{
  const tasks = await Task.find().populate("user");
  res.json(tasks);
});

/* TASK THEO USERNAME */
router.get("/user/:username", async(req,res)=>{
  const user = await User.findOne({username:req.params.username});
  const tasks = await Task.find({user:user._id});
  res.json(tasks);
});

/* TASK TODAY */
router.get("/today", async(req,res)=>{
  const today = new Date();
  today.setHours(0,0,0,0);

  const tasks = await Task.find({
    createdAt:{$gte:today}
  });

  res.json(tasks);
});

/* TASK CHUA DONE */
router.get("/not-done", async(req,res)=>{
  const tasks = await Task.find({isDone:false});
  res.json(tasks);
});

/* TASK USER HO NGUYEN */
router.get("/nguyen", async(req,res)=>{
  const users = await User.find({
    fullName:{$regex:"^Nguyễn"}
  });

  const ids = users.map(u=>u._id);

  const tasks = await Task.find({
    user:{$in:ids}
  });

  res.json(tasks);
});

router.delete("/:id", async(req,res)=>{
  await Task.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

module.exports = router;