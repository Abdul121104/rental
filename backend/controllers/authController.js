const Admin=require("../models/Admin");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");

exports.login=async(req,res)=>{
  const {email,password}=req.body;

  const a=await Admin.findOne({email});
  if(!a) return res.status(401).json({msg:"Invalid credentials"});

  const ok=await bcrypt.compare(password,a.passwordHash);
  if(!ok) return res.status(401).json({msg:"Invalid credentials"});

  const t=jwt.sign(
    {id:a._id},
    process.env.JWT_SECRET,
    {expiresIn:"7d"}
  );

  res.json({token:t});
};
