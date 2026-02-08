const jwt=require("jsonwebtoken");

module.exports=(req,res,next)=>{
  const h=req.headers.authorization;
  if(!h) return res.status(401).json({msg:"No token"});

  const t=h.split(" ")[1];
  try{
    req.admin=jwt.verify(t,process.env.JWT_SECRET);
    next();
  }catch(e){
    res.status(401).json({msg:"Invalid token"});
  }
};
