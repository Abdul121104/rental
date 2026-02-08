import {Link,useNavigate} from "react-router-dom";

export default function Navbar(){
  const nav=useNavigate();

  const logout=()=>{
    localStorage.removeItem("token");
    nav("/login");
  };

  return(
    <nav style={{padding:10,borderBottom:"1px solid #ccc"}}>
      <Link to="/">Dashboard</Link>{" | "}
      <Link to="/properties">Properties</Link>{" | "}
      <Link to="/rents">Rents</Link>{" | "}
      <Link to="/analytics">Analytics</Link>{" | "}
      <button onClick={logout}>Logout</button>
    </nav>
  );
}
