import { useEffect, useState } from "react";
import SideBar from "../components/SideBar";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../../config";
import  "../styles/SideBar.css"
import { Archive, CheckCheck, CheckCircle, ClipboardList, ClipboardPlus, Clock, HistoryIcon, Package, Trash2, Users, Zap } from "lucide-react";
import "../styles/DashBoard.css";

function Dashboard(){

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
        {loading ? <p className="dash-loading">Loading......</p> : user ?  (
         <div className="dashboard-container">
            <SideBar logout = {logout} user= {user} admin={admin} manager={manager} receptionist={receptionist} technican={technican} countAcceptedOrders={countAcceptedOrders} countInProgressOrders={countInProgressOrders}
             countCompletedOrders={countCompletedOrders} countAllOrders={countAllOrders} countAllMaterials={countAllMaterials}
             countAllAdmins = {countAllAdmins} countAllReceptionist={countAllReceptionist} countAllManagers={countAllManagers}
             countAllTechnician={countAllTechnician} countAllEmployees = {countAllEmployees} 
             countAllSoftDeleted={countAllSoftDeleted} countAllClosedOrders={countAllClosedOrders}
              countAllFiredEmployees={countAllFiredEmployees} countDeletedMaterials={countDeletedMaterials} />

             <div className="dash-container"> 
              <div className="dash-welcome"> 
              <h1>Welcome Back, {user?.firstName}</h1>
              <p>Here's quick overwiew of today work.</p>
             </div> 

               <div className="dash-orders">
                <Link to="/dashboard/all-orders" className="order-all"><ClipboardList size={15}/>All Orders  {countAllOrders}</Link>
                <Link to="/dashboard/accepted-orders" className="order-accepted"><CheckCircle size={15}/> Accepted Orders {countAcceptedOrders}</Link>
                <Link to="/dashboard/in-progress-orders" className="order-progress"><Clock size={15}/> In Progress Orders {countInProgressOrders}</Link>
                <Link to="/dashboard/completed-orders" className="order-completed"><CheckCheck size={15}/> Completed  Orders {countCompletedOrders}</Link>
                <Link to="/dashboard/closed-orders" className="order-closed"> <Archive size={15}/>Closed Orders {countAllClosedOrders}</Link>
                <Link to="/dashboard/closed-orders" className="order-deleted"><Trash2 size={15}/> Deleted Orders {countAllSoftDeleted}</Link>
               </div>

               <div className="dash-quick">
                <h1><Zap size={15}/>Qucik Actions</h1>
                {user && (admin || receptionist || manager || technican) && (
                <>
               <Link to={"/dashboard/all-materials"}><Package size={15}/>All materials: {countAllMaterials}</Link>
               <Link to={"/dashboard/all-employees"}> <Users size={15}/>All Emplyees {user && (admin || manager) &&
               ` : ${countAllEmployees}`} </Link> 
               </>
                 )}
                {user && (admin || receptionist || manager) && (
               <Link to={"/dashboard/create-order"}><ClipboardPlus size={15}/>Create Order</Link>
               )}
            </div>

<div className="dash-table">
<h1><HistoryIcon size={15}/>Recent Orders</h1>
<Link to="/dashboard/all-orders">View All </Link>
  <table className="table">
         <thead>
     <tr>
    <th scope="col">Order No</th>
    <th scope="col">Customer </th>
    <th scope="col">Device Amounts </th>
    <th scope="col">Device Status </th>
    </tr>
      </thead>
      <tbody>
        {ordersReceived.map((order : any) => (
    <tr key={order?.id}>
    
    <td>{order?.id}</td>
     <td>{order?.customerDto?.customerFirstName}</td>
     <td>{order?.deviceDto.length}</td>
    <td>{order?.deviceStatus}</td>
    </tr>
   
    ))}
  </tbody>
</table>
</div>
 </div>
            </div>
        ) : (
        <div className="dash-unable">
        <p>Unable to load account information.</p>
        <button onClick={() => window.location.reload()}> Refresh page </button>
        </div>
        )}
    </>
);
}
export default Dashboard;

