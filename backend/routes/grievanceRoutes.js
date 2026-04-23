const express = require("express");
const router = express.Router();
const Grievance = require("../models/Grievance");
const auth = require("../middleware/auth");

router.post("/grievance", auth, async (req,res)=>{
  const data = new Grievance(req.body);
  await data.save();
  res.json(data);
});

router.get("/grievances", auth, async (req,res)=>{
  const data = await Grievance.find();
  res.json(data);
});

router.get("/grievances/:id", auth, async (req,res)=>{
  const data = await Grievance.findById(req.params.id);
  res.json(data);
});

router.put("/grievances/:id", auth, async (req,res)=>{
  const data = await Grievance.findByIdAndUpdate(req.params.id, req.body, {new:true});
  res.json(data);
});

router.delete("/grievances/:id", auth, async (req,res)=>{
  await Grievance.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});

router.get("/grievances/search/:title", auth, async (req,res)=>{
  const data = await Grievance.find({
    title: {$regex: req.params.title, $options: "i"}
  });
  res.json(data);
});

module.exports = router;