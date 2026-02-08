import {useEffect,useState} from "react";
import api from "../api/axios";

export default function Dashboard(){
  const [p,setP]=useState([]);

  useEffect(()=>{
    api.get("/properties").then(r=>setP(r.data));
  },[]);

  const total=p.reduce((s,x)=>s+x.monthlyRent,0);

  return(
    <div>
      <h2>Dashboard</h2>
      <p>Total Properties: {p.length}</p>
      <p>Total Expected Rent: ₹{total}</p>
    </div>
  );
}
