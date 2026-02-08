const mongoose=require("mongoose");

const RentSchema=new mongoose.Schema({
  propertyId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Property",
    required:true
  },
  month:{
    type:String, // YYYY-MM
    required:true
  },
  amount:{
    type:Number,
    required:true
  },
  status:{
    type:String,
    enum:["PAID","UNPAID"],
    default:"UNPAID"
  },
  paidOn:{
    type:Date,
    default:null
  }
},{
  timestamps:true
});

RentSchema.index({propertyId:1,month:1},{unique:true});

module.exports=mongoose.model("Rent",RentSchema);
