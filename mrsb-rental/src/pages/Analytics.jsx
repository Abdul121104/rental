import {useState} from "react";
import api from "../api/axios";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale
} from "chart.js";
import {Bar} from "react-chartjs-2";

ChartJS.register(BarElement,CategoryScale,LinearScale);

export default function Analytics(){
  const [month,setMonth]=useState("");
  const [data,setData]=useState([]);

  const load=async()=>{
    const r=await api.get(`/analytics/monthly?month=${month}`);
    setData(r.data);
  };

  const paid=data.find(x=>x._id==="PAID")?.total||0;
  const unpaid=data.find(x=>x._id==="UNPAID")?.total||0;

  return(
    <div>
      <h2>Analytics</h2>

      <input
        type="month"
        onChange={e=>setMonth(e.target.value)}
      />
      <button onClick={load}>Load</button>

      <Bar
        data={{
          labels:["Paid","Unpaid"],
          datasets:[{
            label:"Rent Amount",
            data:[paid,unpaid]
          }]
        }}
      />
    </div>
  );
}
