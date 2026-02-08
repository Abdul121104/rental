const Rent=require("../models/Rent");

exports.monthly=async(req,res)=>{
  const m=req.query.month;

  const d=await Rent.aggregate([
    {$match:{month:m}},
    {$group:{
      _id:"$status",
      total:{$sum:"$amount"}
    }}
  ]);

  res.json(d);
};
exports.property=async(req,res)=>{
  const r=await Rent.find({
    propertyId:req.params.id
  }).sort({month:1});
  res.json(r);
};
