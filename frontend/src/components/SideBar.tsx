import { Link } from "react-router-dom";


function SideBar({logout,user,admin,manager,receptionist,technican,countAcceptedOrders,
  countInProgressOrders,countCompletedOrders,countAllOrders,countAllMaterials,countAllAdmins,countAllReceptionist
,countAllManagers,countAllTechnician , countAllEmployees,countAllSoftDeleted,countAllClosedOrders,countAllFiredEmployees
,countDeletedMaterials} : any){
    return(
         <div className="d-flex">
  <nav className="bg-dark text-white vh-100 p-3" style={{ width: "250px" }}>
    <div className="container-fluid d-flex flex-column align-items-start">
      <a className="navbar-brand text-white mb-4" href="#">
        Navbar
      </a>
      <button className="navbar-toggler mb-3"type="button" data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" 
        aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse show w-100" id="navbarSupportedContent">
        <ul className="nav flex-column w-100">
          <li className="nav-item">
            <Link to={"/account-information"}>Account Information</Link>
          </li>
          
          {user && (admin || receptionist || manager || technican) && (
            <div>
              <Link to={"/dashboard/all-deleted"}>All Deleted: {countAllSoftDeleted}</Link>
              <br/>
              <Link to={"/dashboard/all-orders"}>All Orders: {countAllOrders}</Link>
              <br/>
              <Link to={"/dashboard/accepted-orders"}>Accepted Orders:<span>{countAcceptedOrders}</span></Link>
              <br/>
              <Link to={"/dashboard/in-progress-orders"}>In Progress Orders:{countInProgressOrders} </Link>
              <br/>
              <Link to={"/dashboard/completed-orders"}>Completed Orders: {countCompletedOrders}</Link>
              <br/>
              <Link to={"/dashboard/closed-orders"}>Closed Orders: {countAllClosedOrders}</Link>
              <br/>
              <Link to={"/dashboard/all-materials"}>All materials: {countAllMaterials}</Link>
              <br/>
              <Link to={"/dashboard/all-employees"}> All Emplyees {user && (admin || manager) &&
               ` : ${countAllEmployees}`} </Link> 
            </div>
          )}

          {user && (admin || manager) && (
            <div>
              <Link to={"/dashboard/add-material"}>Add new Material</Link>   
              <br/>
              <Link to={"/dashboard/terminated-employees"}> All Terimated Emplyees: {countAllFiredEmployees}</Link> 
              <br/>
              <Link to={"/dashboard/deleted-materials"}>Deleted Materials : {countDeletedMaterials}</Link>
              <br/>
            <p>All Admins : {countAllAdmins}</p>
             <br/>
            <p>All Receptionist : {countAllReceptionist}</p>
            <br/>
            <p>All Managers : {countAllManagers}</p>
            <br/>
            <p>All Technicians : {countAllTechnician}</p>
           
            <br/>
          
            </div>
          )}
          

          {user && (admin || receptionist || manager) && (
            <>
            <Link to={"/dashboard/create-order"}>Create Order</Link>
             </>
          )}
          {user && (admin) && (
                  <Link to={"/dashboard/create-employee"}>CreateEmployee</Link>
          )}

         

          <li className="nav-item dropdown">
            <a className="nav-link dropdown-toggle text-white" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              Dropdown
            </a>
            <ul className="dropdown-menu">
              <li><button className="btn btn-danger" type="button" onClick={logout}>Logout</button></li>
              <li><h1>{user?.firstName}</h1></li>
              <li><a className="dropdown-item" href="#">Something else here</a></li>
            </ul>
          </li>

          <li className="nav-item">
            <a className="nav-link disabled" aria-disabled="true">
              Disabled
            </a>
          </li>
        </ul>

        <form className="d-flex mt-4" role="search">
          <input className="form-control me-2"  type="search"  placeholder="Search" aria-label="Search"/>
          <button className="btn btn-outline-success" type="submit">
            Search
          </button>
        </form>
      </div>
    </div>
  </nav>
</div>
    )
}

export default SideBar;