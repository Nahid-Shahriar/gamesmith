import { Routes, Route } from "react-router-dom";
import './App.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Home from './pages/Home/Home';
import Services from './pages/Services/Services';
import Partners from './pages/Partners/Partners';
import Login from './pages/Login/Login';
import SignUp from './pages/SignUp/SignUp';
import ServiceDetails from './pages/Services/ServiceDetails';
import PartnersDetails from './pages/Partners/PartnersDetails';
import AuthProvider from "./context/AuthProvider";
import PrivateOutlet from "./components/PrivateOutlet";
import Dashboard from "./pages/Dashboard/Dashboard";
import PartnerDashboard from "./pages/Partner/PartnerDashboard";
import AdminDashboard from "./pages/Admin/AdminDashboard";

function App() {
  return (
    <div className="App">
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/services" element={ <Services/>} />
        <Route path="/service-details/:id" element={<ServiceDetails/>} />
        <Route path="/Partners" element={ <Partners/>} />
        <Route path="/Partner-details/:id" element={<PartnersDetails/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/SignUp" element={<SignUp/>} />
        <Route path="/" element={<PrivateOutlet />}>
            <Route path="/dashboard" element={<Dashboard />}/>
            <Route path="/admin" element={<AdminDashboard />}/>
            <Route path="/partner" element={<PartnerDashboard />}/>
        </Route>
      </Routes>
    </AuthProvider>
    
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      limit={3}
    />
  </div>
    );
}

export default App;
