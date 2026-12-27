import { BriefcaseBusiness, ClipboardList, ClipboardPlus, Headset, LayoutDashboard, Package, PackagePlus, ShieldCheck, Trash2, UserPlus, UserRound, Users, UserX, Wrench } from "lucide-react";
import { Link } from "react-router-dom";


function SideBar({logout,user,admin,manager,receptionist,technican,countAcceptedOrders,
  countInProgressOrders,countCompletedOrders,countAllOrders,countAllMaterials,countAllAdmins,countAllReceptionist
,countAllManagers,countAllTechnician , countAllEmployees,countAllSoftDeleted,countAllClosedOrders,countAllFiredEmployees
,countDeletedMaterials} : any){
    return(
  <nav className="nav-container" >
    <div >
    <li className="fastFix">
     <h1>FastFix</h1>
     <p>Service Managment</p>
     </li>
      <hr/>
      <div >
        <ul  >
          
          {user && (admin || receptionist || manager || technican) && (
            <>
              
            <li className="user-conatiner">
             <img src={user?.picture ? `data:${user.pictureContentType};base64,${user?.picture}` : 
            "/no_image.png" }  alt="Loadning..."/>

         <div>
            <div className="user-name">
             <span>{user?.firstName}</span>  <span>{user?.lastName}</span>
             </div>
           
             <p>{user?.roleDto?.map((role: any) => role.role).join(", ")}</p>
             </div>
             </li>

            
             
             <li className="side-select">
                 <ClipboardList size={15} />
             <select onChange={(e) => {window.location.href = e.target.value}} value="">
              <option value="" disabled>Orders</option>
              <option value={"/dashboard/all-orders"} >All Orders: {countAllOrders} </option>
              <option value={"/dashboard/accepted-orders"} >Accepted Orders:{countAcceptedOrders} </option>
              <option value={"/dashboard/in-progress-orders"} >In Progress Orders:{countInProgressOrders}</option>
              <option value={"/dashboard/completed-orders"} >Completed Orders: {countCompletedOrders}</option>
              <option value={"/dashboard/closed-orders"} >Closed Orders: {countAllClosedOrders}</option>
              <option value={"/dashboard/all-deleted"} >All Deleted Orders: {countAllSoftDeleted} </option>
             </select>
             </li>
             <hr/>
              <li className="side-dash">
              <Link to={"/dashboard"}><LayoutDashboard size={15}/>DashBoard</Link>
              <Link to={"/dashboard/all-materials"}><Package size={15}/>All materials: {countAllMaterials}</Link>
              <Link to={"/dashboard/all-employees"}> <Users size={15}/>All Emplyees {user && (admin || manager) &&
               ` : ${countAllEmployees}`} </Link> 
              </li>

            </>
          )}

          {user && (admin || manager) && (
            <div>
              <li className="side-managment">
                <h1>Management</h1>
              <Link to={"/dashboard/add-material"}>< PackagePlus size={15}/>Add new Material</Link>  
              <Link to={"/dashboard/deleted-materials"}>< Trash2 size={15}/> Deleted Materials : {countDeletedMaterials}</Link>
              <Link to={"/dashboard/terminated-employees"}>< UserX size={15}/>Terimated Emplyees: {countAllFiredEmployees}</Link> 
          
            <p>< ShieldCheck size={15}/> Admins : {countAllAdmins}</p>
            <p>< Headset size={15}/>Receptionist : {countAllReceptionist}</p>
            <p>< BriefcaseBusiness size={15}/> Managers : {countAllManagers}</p>
            <p><Wrench size={15}/> Technicians : {countAllTechnician}</p>
           </li>
            </div>
          )}

          {user && (admin || receptionist || manager) && (
           <li className="side-create">
            <Link to={"/dashboard/create-order"}><ClipboardPlus size={15}/>Create Order</Link>
            </li>
             
          )}
          {user && (admin) && (
            <li className="side-employee">
        <Link to={"/dashboard/create-employee"}><UserPlus size={15}/>CreateEmployee</Link>
        </li>
          )}
          <hr/>
       {user && (admin || receptionist || manager || technican) && (
        <div className="side-operation">
        <button  type="button" onClick={logout}>Logout</button>
        <Link to={"/account-information"}><UserRound size={15}/>Account</Link>
        </div>
         )}

        </ul>
      </div>
    </div>
  </nav>

    )
}

export default SideBar;