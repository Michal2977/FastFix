import { useEffect, useState } from "react";
import SideBar from "../components/SideBar";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../config";

function Dashboard(){

     const [user, setUser] = useState<any>(null);
    const navigate = useNavigate();
    const [inncorectMessage,setIncorrectMessage] = useState("");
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
    const getUser = async() => {
        try{
            const response = await fetch(`${API_URL}/api/auth/account-information`,{
                credentials : "include"
            });
            if(response.status === 401){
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
        {loading ? <p>Loading......</p> : user ?  (
            <div>
            <SideBar logout = {logout} user= {user} admin={admin} manager={manager} receptionist={receptionist} technican={technican} countAcceptedOrders={countAcceptedOrders} countInProgressOrders={countInProgressOrders}
             countCompletedOrders={countCompletedOrders} countAllOrders={countAllOrders} countAllMaterials={countAllMaterials}
             countAllAdmins = {countAllAdmins} countAllReceptionist={countAllReceptionist} countAllManagers={countAllManagers}
             countAllTechnician={countAllTechnician} countAllEmployees = {countAllEmployees} 
             countAllSoftDeleted={countAllSoftDeleted} countAllClosedOrders={countAllClosedOrders}
              countAllFiredEmployees={countAllFiredEmployees} countDeletedMaterials={countDeletedMaterials} />
 
            </div>
        ) : (
        <>
        <p>Unable to load account information.</p>
        <button onClick={() => window.location.reload()}> Refresh page </button>
            </>
        )}
    </>
);
}
export default Dashboard;

