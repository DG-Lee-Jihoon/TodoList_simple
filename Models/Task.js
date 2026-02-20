const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({

  title:String,

  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },

  assignedUsers:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  }],

  doneUsers:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  }],

  isDone:{
    type:Boolean,
    default:false
  },

  doneAt:Date,

  createdAt:{
    type:Date,
    default:Date.now
  }
});

module.exports = mongoose.model("Task", taskSchema);