import { BrowserRouter, Route, Routes, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AccountInfomation from "./pages/Account-Information";
import CreateEmplyee from "./pages/Create-Employee";
import VerifyFailed from "./pages/Verify-Failed";
import ResendEmail from "./pages/Resend-Email";
import ForgotPassword from "./pages/Forgot-Password";
import ResetPassword from "./pages/Reset-Password";
import CreateOrder from "./pages/Create-Order";
import AllOrders from "./pages/All-Orders";
import AcceptedOrders from "./pages/Accepted-Orders";
import InProgressOrders from "./pages/In-Progress-Orders";
import CompletedOrders from "./pages/Completed-Orders";
import AddMaterial from "./pages/Add-Material";
import AllMaterials from "./pages/All-Materials";
import MaterialDetails from "./pages/Material-Details";
import UpdateMaterial from "./pages/Update-Material";
import OrderDetails from "./pages/Order-Details";
import AllEmplyees from "./pages/All-Employees";
import EmployeeInformation from "./pages/Employee-Information";
import ChangeEmployeeData from "./pages/Change-Employee-Data";
import CompletedOrder from "./pages/Complete-Order";
import AllSoftDelted from "./pages/All-Soft-Deleted";
import MaterialDelivery from "./pages/Material-Delivery";
import DeliveryDetails from "./pages/Delivery-Details";
import ClosedOrders from "./pages/Closed-Orders";
import TerminatedEmploees from "./pages/Terminated-Employees";
import AllDeletedMaterials from "./pages/All-Deleted-Materials";
import Conversation from "./pages/Conversation";
import DashboardLayout from "./pages/DashboardLayout";
import { useEffect, useState } from "react";
import { API_URL } from "../config";



function App(){
return(
  <BrowserRouter>
  <AppContent/>
  </BrowserRouter>
);
}

function AppContent() {
    const [user, setUser] = useState<any>(null);
    const navigate = useNavigate();
    const [ordersReceived,setOrdersReceived] = useState<any>([]);
    const [page,setPage] = useState(0);
    const [pageSize,setPageSize] = useState(5);
    const [totalPages,setTotalPages] = useState(0);
    const [totalElements,setTotalElements] = useState(0);
    const [search,setSearch] = useState("");
    const [countAcceptedOrders,setCountAcceptedOrders] = useState(0);
    const [countInProgressOrders,setCountInProgressOrders] = useState(0);
    const [countCompletedOrders,setCountCompletedOrders] = useState(0);
    const [countAllOrders,setCountAllOrders] = useState(0);
    const [countAllMaterials,setCountAllMaterials] = useState(0);
    const [countAllSoftDeleted,setAllCountSoftDeleted] = useState(0);

    const [countAllAdmins,setCountAllAdmins] = useState(0);
    const [countAllReceptionist,setCountAllReceptionist] = useState(0);
    const [countAllManagers,setCountAllManagers] = useState(0);
    const [countAllTechnician,setCountAllTechnician] = useState(0);   
    const [countAllEmployees,setCountAllEmployees] = useState(0); 
    const [countAllClosedOrders,setCountClosedOrders] = useState(0);
    const [countAllFiredEmployees,setCountAllFiredEmployees] = useState(0);
    const [countDeletedMaterials,setCountDeleteMaterials] = useState(0);
      const [loading ,setLoading] = useState(true);

     const admin = user?.roleDto?.some((role: {role :String}) => role.role === "ADMIN");
     const manager = user?.roleDto?.some((role : {role : String}) => role.role === "MANAGER");
     const receptionist = user?.roleDto?.some((role : {role : String}) => role.role === "RECEPTIONIST");
     const technican = user?.roleDto?.some((role :{role : String}) => role.role ===  "TECHNICIAN");
  
     useEffect(() => {
      const fetchCouners = async() => {
        if(!admin && !manager) return;
        const [allAdminsResponse,allReceptionistResponse,allManagersResponse,allTchnicianResponse
            ,allEmployeesResponse,terminatedResponse,materialsDeletedResponse] = await Promise.all([
                 fetch(`${API_URL}/api/count-admins`,{credentials : "include"}),
                fetch(`${API_URL}/api/counts-receptionist`,{credentials : "include"}),
                fetch(`${API_URL}/api/counts-managers`,{credentials : "include"}),
                fetch(`${API_URL}/api/counts-technician` ,{credentials : "include"}),
                fetch(`${API_URL}/api/counts-employees`,{credentials : "include"}),
                fetch(`${API_URL}/api/count-fired`,{credentials : "include"}),
                fetch(`${API_URL}/api/count-deleted`,{credentials : "include"})
            ])

        const adminCounter = await allAdminsResponse.json();
        const receptionistCounter = await allReceptionistResponse.json();
        const managerCounter = await allManagersResponse.json();
        const technicianCounter = await allTchnicianResponse.json();
        const employeesCounter = await allEmployeesResponse.json();
        const termiantedCounter = await terminatedResponse.json();
        const deletedMaterialsCounter = await materialsDeletedResponse.json();

        setCountAllAdmins(adminCounter);
           setCountAllReceptionist(receptionistCounter);
           setCountAllManagers(managerCounter);
           setCountAllTechnician(technicianCounter);
           setCountAllEmployees(employeesCounter);
           setCountAllFiredEmployees(termiantedCounter);
           setCountDeleteMaterials(deletedMaterialsCounter);
      }
  
      fetchCouners();
    },[admin,manager])

     useEffect(() => {
         const findOrders =  async() =>{
             try{
                 const response = await fetch(`${API_URL}/api/all-orders?page=${page}&size=${pageSize}&search=${search}`,{
                     credentials : "include"
                 });
 
                 if(response.status === 401){
                    navigate("/login");
                    return;
                 }
 
                 const data = await response.json();
                 setOrdersReceived(data.content);
                 setTotalElements(data.page.totalElements);
                 setTotalPages(data.page.totalPages);
 
             }catch(error){
                 console.log(error);
             }finally{
                 setLoading(false);
             }
         }
         findOrders();
     },[navigate,page,pageSize,search]);
 
     useEffect(() => {
     const getUser = async() => {
         try{
             const response = await fetch(`${API_URL}/api/auth/account-information`,{
                 credentials : "include"
             });

             if(!response.ok){
                return;
             }
             if(response.status === 401 || response.status === 403){
              navigate("/login");
              return;
             }
 
             const data = await response.json();
             setUser(data);
  
             const [allResponse,acceptedResponse,inProgressResponse,completedResponse,
                 materialsResponse,softDeletedResponse,closedResponse]= await Promise.all([
                 fetch(`${API_URL}/api/count-all`,{credentials : "include"}),
                 fetch(`${API_URL}/api/count-accepted`,{credentials: "include"}),
                 fetch(`${API_URL}/api/count-in-progress`,{credentials: "include"}),
                 fetch(`${API_URL}/api/count-completed`,{credentials: "include"}),
                 fetch(`${API_URL}/api/count-materials`,{credentials  : "include"}),
                 fetch(`${API_URL}/api/count-soft-deleted`,{credentials  : "include"}),
                 fetch(`${API_URL}/api/count-closed`,{credentials : "include"}),
               
             ])
            const all = await allResponse.json();
            const accepted = await acceptedResponse.json();
            const inProgress = await inProgressResponse.json();
            const completed = await completedResponse.json();
            const materials = await materialsResponse.json();
            const deleted = await softDeletedResponse.json();
            const closed = await closedResponse.json();
 
           
            
            setCountAllOrders(all);
            setCountAcceptedOrders(accepted);
            setCountInProgressOrders(inProgress);
            setCountCompletedOrders(completed);
            setCountAllMaterials(materials);
            setAllCountSoftDeleted(deleted);
            setCountClosedOrders(closed);
 
 
         }catch(error){
             console.log(error);
         }finally{
             setLoading(false);
         }
     };
        getUser();
 
     },[navigate]);
 const logout = async() => {
        try{
            const csrfResponse = await fetch(`${API_URL}/api/auth/csrf`,{
                credentials : "include"
            });

            if(!csrfResponse.ok){
                return;
            }

            const cookie = document.cookie.split("; ").find(row => row.startsWith("XSRF-TOKEN="));

            if(!cookie){
                return;
            }

            const csrfToken = decodeURIComponent(cookie.substring("XSRF-TOKEN=".length));

            const response = await fetch(`${API_URL}/api/auth/logout`,{
                method : "POST",
                credentials : "include",
                headers : {"X-XSRF-TOKEN" : csrfToken}
            });

            if(response.ok){
                const text = await response.json();
                navigate("/login",{state: {message: text.message}});
            }
        }catch(error){
            console.log(error);
        }
    }

  return (
    <>
               
     <Routes>
      <Route path="/login" element={<Login/>} />
      <Route path="/verify-failed" element={<VerifyFailed/>} />
      <Route path="/resend-email" element={<ResendEmail/>} />
      <Route path="/forgot-password" element={<ForgotPassword/>} />
      <Route path="/reset-password" element={<ResetPassword/>} />
      

      <Route element={<DashboardLayout logout = {logout} user= {user} admin={admin} manager={manager} receptionist={receptionist} technican={technican} countAcceptedOrders={countAcceptedOrders} countInProgressOrders={countInProgressOrders}
             countCompletedOrders={countCompletedOrders} countAllOrders={countAllOrders} countAllMaterials={countAllMaterials}
             countAllAdmins = {countAllAdmins} countAllReceptionist={countAllReceptionist} countAllManagers={countAllManagers}
             countAllTechnician={countAllTechnician} countAllEmployees = {countAllEmployees} 
             countAllSoftDeleted={countAllSoftDeleted} countAllClosedOrders={countAllClosedOrders}
              countAllFiredEmployees={countAllFiredEmployees} countDeletedMaterials={countDeletedMaterials} />}>
      <Route path="/dashboard" element={<Dashboard/>} />
      <Route path="/account-information" element={<AccountInfomation/>} />
      <Route path="/dashboard/create-employee" element={<CreateEmplyee/>} />
      <Route path="/dashboard/create-order" element={<CreateOrder/>} />
      <Route path="/dashboard/all-orders" element={<AllOrders/>} />
      <Route path="/dashboard/accepted-orders" element={<AcceptedOrders/>} />
      <Route path="/dashboard/in-progress-orders" element={<InProgressOrders/>} />
      <Route path="/dashboard/completed-orders" element={<CompletedOrders/>} />
      <Route path="/dashboard/add-material" element={<AddMaterial/>} />
      <Route path="/dashboard/all-materials" element={<AllMaterials/>} />
      <Route path="/dashboard/all-materials/details/:id" element={<MaterialDetails/>} />
      <Route path="/dashboard/all-materials/update-material/:id" element={<UpdateMaterial/>} />
      <Route path="/dashboard/order-details/:id" element={<OrderDetails/>} />
      <Route path="/dashboard/all-employees" element={<AllEmplyees/>} />
      <Route path="/dashboard/all-employees/get-employee/:id" element={<EmployeeInformation/>} />
      <Route path="/dashboard/all-employees/update-employee/:id" element={<ChangeEmployeeData/>} />
      <Route path="/dashboard/in-progress-orders/complete-order/:id" element={<CompletedOrder/>} />
      <Route path="/dashboard/all-deleted" element={<AllSoftDelted/>} />
      <Route path="/dashboard/all-materials/delivery-material/:id" element={<MaterialDelivery/>} />
      <Route path="/dashboard/delivery-details/:id" element={<DeliveryDetails/>} />
      <Route path="/dashboard/closed-orders" element={<ClosedOrders/>} />
      <Route path="/dashboard/terminated-employees" element={<TerminatedEmploees/>} />
      <Route path="/dashboard/deleted-materials" element={<AllDeletedMaterials/>} />
      <Route path="/dashboard/all-employees/conversation/:id" element={<Conversation/>} />
</Route>
     </Routes>
  </>
  )
}

export default App
