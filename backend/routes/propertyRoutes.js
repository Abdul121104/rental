const r=require("express").Router();
const a=require("../middleware/auth");
const c=require("../controllers/propertyController");

r.use(a);

r.post("/",c.create);
r.get("/",c.getAll);
r.put("/:id",c.update);
r.delete("/:id",c.remove);

module.exports=r;
