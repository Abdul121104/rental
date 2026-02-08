import {useEffect,useState} from "react";
import api from "../api/axios";

export default function Rents(){
  const [month,setMonth]=useState("");
  const [rents,setRents]=useState([]);

  const load=()=>{
    if(!month) return;
    api.get(`/rents?month=${month}`).then(r=>setRents(r.data));
  };

  const generate=async()=>{
    if(!month) return alert("Select month");
    await api.post("/rents/generate",{month});
    load();
  };

  const pay=async(id)=>{
    await api.put(`/rents/${id}/pay`);
    load();
  };

  useEffect(load,[month]);

  return(
    <div>
      <h2>Rents</h2>

      <input
        type="month"
        onChange={e=>setMonth(e.target.value)}
      />
      <button onClick={generate}>Generate Rent</button>

      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Property</th>
            <th>Tenant</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rents.map(r=>(
            <tr key={r._id}>
              <td>{r.propertyId.name}</td>
              <td>{r.propertyId.tenantName}</td>
              <td>₹{r.amount}</td>
              <td>{r.status}</td>
              <td>
                {r.status==="UNPAID" &&
                  <button onClick={()=>pay(r._id)}>Mark Paid</button>
                }
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
