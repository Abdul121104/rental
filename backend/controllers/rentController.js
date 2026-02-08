const Rent=require("../models/Rent");
const Property=require("../models/Property");

exports.generate=async(req,res)=>{
  const {month}=req.body;

  const props=await Property.find({isOccupied:true});

  let created=0;
  for(const p of props){
    try{
      await Rent.create({
        propertyId:p._id,
        month,
        amount:p.monthlyRent
      });
      created++;
    }catch(e){}
  }

  res.json({msg:`${created} rents generated`});
};
exports.getByMonth=async(req,res)=>{
  const r=await Rent.find({month:req.query.month})
    .populate("propertyId");
  res.json(r);
};
exports.pay=async(req,res)=>{
  const r=await Rent.findByIdAndUpdate(
    req.params.id,
    {status:"PAID",paidOn:new Date()},
    {new:true}
  );
  res.json(r);
};
