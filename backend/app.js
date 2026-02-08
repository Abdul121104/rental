const express=require("express");
const cors=require("cors");

const app=express();

app.use(cors());
app.use(express.json());

app.use("/api/auth",require("./routes/authRoutes"));
app.use("/api/properties",require("./routes/propertyRoutes"));
app.use("/api/rents",require("./routes/rentRoutes"));
app.use("/api/analytics",require("./routes/analyticsRoutes"));

module.exports=app;
