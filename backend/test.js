const axios=require("axios");

const API="http://localhost:5000/api";

let TOKEN="";
let PROPERTY_ID="";
let RENT_ID="";

(async()=>{
  try{
    console.log("🔐 LOGIN");
    const login=await axios.post(`${API}/auth/login`,{
      email:"admin@test.com",
      password:"admin123"
    });

    TOKEN=login.data.token;
    console.log("Token OK\n");

    const auth={
      headers:{Authorization:`Bearer ${TOKEN}`}
    };

    console.log("🏠 CREATE PROPERTY");
    const prop=await axios.post(
      `${API}/properties`,
      {
        name:"Flat A-101",
        tenantName:"Rahul",
        monthlyRent:12000,
        isOccupied:true
      },
      auth
    );

    PROPERTY_ID=prop.data._id;
    console.log("Property ID:",PROPERTY_ID,"\n");

    console.log("📋 GET PROPERTIES");
    const props=await axios.get(`${API}/properties`,auth);
    console.log(props.data,"\n");

    console.log("💰 GENERATE RENT FOR MONTH");
    await axios.post(
      `${API}/rents/generate`,
      {month:"2026-01"},
      auth
    );
    console.log("Rent generated\n");

    console.log("📆 GET RENT FOR MONTH");
    const rents=await axios.get(
      `${API}/rents?month=2026-01`,
      auth
    );

    RENT_ID=rents.data[0]._id;
    console.log(rents.data,"\n");

    console.log("✅ MARK RENT AS PAID");
    await axios.put(
      `${API}/rents/${RENT_ID}/pay`,
      {},
      auth
    );
    console.log("Rent paid\n");

    console.log("📊 MONTHLY ANALYTICS");
    const analytics=await axios.get(
      `${API}/analytics/monthly?month=2026-01`,
      auth
    );
    console.log(analytics.data,"\n");

    console.log("📈 PROPERTY RENT HISTORY");
    const history=await axios.get(
      `${API}/analytics/property/${PROPERTY_ID}`,
      auth
    );
    console.log(history.data,"\n");

    console.log("🗑 DELETE PROPERTY");
    await axios.delete(
      `${API}/properties/${PROPERTY_ID}`,
      auth
    );
    console.log("Property deleted\n");

    console.log("✅ ALL TESTS PASSED");
  }catch(e){
    console.error("❌ TEST FAILED");
    if(e.response){
      console.error(e.response.data);
    }else{
      console.error(e.message);
    }
  }
})();
