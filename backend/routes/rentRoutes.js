const r=require("express").Router();
const a=require("../middleware/auth");
const c=require("../controllers/rentController");

r.use(a);

r.post("/generate",c.generate);
r.get("/",c.getByMonth);
r.put("/:id/pay",c.pay);

module.exports=r;
