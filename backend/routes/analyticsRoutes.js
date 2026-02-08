const r=require("express").Router();
const a=require("../middleware/auth");
const c=require("../controllers/analyticsController");

r.use(a);

r.get("/monthly",c.monthly);
r.get("/property/:id",c.property);

module.exports=r;
