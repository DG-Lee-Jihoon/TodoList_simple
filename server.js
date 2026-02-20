const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const methodOverride = require("method-override");

const Task = require("./Models/Task");

const userRoutes = require("./Routes/userRoutes");
const taskRoutes = require("./Routes/taskRoutes");

const app = express();

app.set("view engine","ejs");
app.use(bodyParser.urlencoded({extended:true}));
app.use(methodOverride("_method"));

/* CONNECT MONGODB */
mongoose.connect("mongodb://127.0.0.1:27017/todoDB")
.then(()=>console.log("Mongo connected"))
.catch(err=>console.log(err));

/* USE ROUTES */
app.use("/users", userRoutes);
app.use("/tasks", taskRoutes);

/* WEB UI */
app.get("/", async(req,res)=>{
  const tasks = await Task.find();
  res.render("index",{tasks});
});

/* ADD TASK WEB */
app.post("/add", async(req,res)=>{
  await Task.create({title:req.body.title});
  res.redirect("/");
});

/* START SERVER */
app.listen(3000,()=>{
  console.log("Server running http://localhost:3000");
});