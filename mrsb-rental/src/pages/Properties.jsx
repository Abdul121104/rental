import {useEffect,useState} from "react";
import api from "../api/axios";

export default function Properties(){
  const [l,setL]=useState([]);
  const [f,setF]=useState({name:"",tenantName:"",monthlyRent:""});

  const load=async()=>{
    const r=await api.get("/properties");
    setL(r.data);
  };

  useEffect(()=>{
    load();
  },[]);

  const add=async()=>{
    await api.post("/properties",{
      ...f,
      monthlyRent:Number(f.monthlyRent)
    });
    setF({name:"",tenantName:"",monthlyRent:""});
    load();
  };

  return(
    <div>
      <h2>Properties</h2>

      <input
        placeholder="Name"
        value={f.name}
        onChange={e=>setF({...f,name:e.target.value})}
      />
      <input
        placeholder="Tenant"
        value={f.tenantName}
        onChange={e=>setF({...f,tenantName:e.target.value})}
      />
      <input
        placeholder="Rent"
        value={f.monthlyRent}
        onChange={e=>setF({...f,monthlyRent:e.target.value})}
      />
      <button onClick={add}>Add</button>

      <ul>
        {l.map(x=>(
          <li key={x._id}>
            {x.name} – {x.tenantName} – ₹{x.monthlyRent}
          </li>
        ))}
      </ul>
    </div>
  );
}
