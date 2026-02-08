import {BrowserRouter,Routes,Route} from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Properties from "./pages/Properties";
import Rents from "./pages/Rents";
import Analytics from "./pages/Analytics";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

export default function App(){
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>}/>

        <Route path="/" element={
          <ProtectedRoute>
            <Navbar/>
            <Dashboard/>
          </ProtectedRoute>
        }/>

        <Route path="/properties" element={
          <ProtectedRoute>
            <Navbar/>
            <Properties/>
          </ProtectedRoute>
        }/>

        <Route path="/rents" element={
          <ProtectedRoute>
            <Navbar/>
            <Rents/>
          </ProtectedRoute>
        }/>

        <Route path="/analytics" element={
          <ProtectedRoute>
            <Navbar/>
            <Analytics/>
          </ProtectedRoute>
        }/>
      </Routes>
    </BrowserRouter>
  );
}
