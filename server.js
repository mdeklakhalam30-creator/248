const express=require("express");
const axios=require("axios");
const cors=require("cors");

const app=express();
app.use(express.json({limit:"10mb"}));
app.use(cors());

let tasks=[];
let otpStore={};

// ADD TASK
app.post("/add-task",(req,res)=>{
  tasks.push({...req.body,status:"Pending"});
  res.json({ok:true});
});

// GET TASKS
app.get("/tasks",(req,res)=>{
  res.json(tasks);
});

// UPLOAD IMAGE
app.post("/upload",(req,res)=>{
  tasks[req.body.index].image=req.body.image;
  res.json({ok:true});
});

// COMPLETE TASK
app.post("/complete",(req,res)=>{
  tasks[req.body.index].status="Completed";
  res.json({ok:true});
});

// SEND OTP
app.post("/send-otp",async(req,res)=>{
  let phone=req.body.phone;
  let otp=Math.floor(1000+Math.random()*9000);
  otpStore[phone]=otp;

  await axios.post("https://www.fast2sms.com/dev/bulkV2",{
    route:"otp",
    variables_values:otp,
    numbers:phone
  },{
    headers:{authorization:"YOUR_API_KEY"}
  });

  res.json({ok:true});
});

// VERIFY OTP
app.post("/verify-otp",(req,res)=>{
  if(otpStore[req.body.phone]==req.body.otp){
    res.json({success:true});
  }else{
    res.json({success:false});
  }
});

app.listen(3000,()=>console.log("Server running"));