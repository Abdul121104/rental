const Property=require("../models/Property");

exports.create=async(req,res)=>{
  const p=await Property.create(req.body);
  res.json(p);
};

exports.getAll=async(req,res)=>{
  const p=await Property.find().sort({createdAt:-1});
  res.json(p);
};

exports.update=async(req,res)=>{
  const p=await Property.findByIdAndUpdate(
    req.params.id,
    req.body,
    {new:true}
  );
  res.json(p);
};

exports.remove=async(req,res)=>{
  await Property.findByIdAndDelete(req.params.id);
  res.json({msg:"Deleted"});
};
