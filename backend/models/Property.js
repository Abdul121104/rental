const mongoose=require("mongoose");

const PropertySchema=new mongoose.Schema({
  name:{
    type:String,
    required:true
  },
  address:{
    type:String
  },
  tenantName:{
    type:String
  },
  monthlyRent:{
    type:Number,
    required:true
  },
  isOccupied:{
    type:Boolean,
    default:true
  }
},{
  timestamps:true
});

module.exports=mongoose.model("Property",PropertySchema);
