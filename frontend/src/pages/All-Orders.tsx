import {  useEffect, useState } from "react";
import { API_URL } from "../../config";
import {  useNavigate } from "react-router-dom";
import { ClipboardList, Search } from "lucide-react";
import "../styles/Information.css";
import "../styles/Orders-tables.css";


function AllOrders(){

    const [ordersReceived,setOrdersReceived] = useState<any>([]);
    const [loading ,setLoading] = useState(true);
    const navigate = useNavigate();
    const [page,setPage] = useState(0);
    const [pageSize,setPageSize] = useState(10);
    const [totalPages,setTotalPages] = useState(0);
    const [totalElements,setTotalElements] = useState(0);
    const [search,setSearch] = useState("");
    const [failedMessage,setFailedMessage] = useState("");
     const [successMessage,setSuccessMessage] = useState("");
     const [user,setUser] = useState<any>(null);


    useEffect(() => {
        const findOrders =  async() =>{
            try{
                const response = await fetch(`${API_URL}/api/all-orders?page=${page}&size=${pageSize}&search=${search}`,{
                    credentials : "include"
                });

                if(response.status === 401 || response.status === 403){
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
            const data = await response.json();
        setUser(data);
            }catch(error){
                console.log(error);
            }

        }
        getUser();
     
    },[]);

    const admin  = user?.roleDto?.some((role  :{ role : String}) => role.role === "ADMIN" );
    const technican = user?.roleDto?.some((role :{role : String}) => role.role ===  "TECHNICIAN");
    const manager = user?.roleDto?.some((role : {role : String}) => role.role === "MANAGER");

       const  getCsrfToken = () => {return document.cookie.split("; ").find(row => row.startsWith("XSRF-TOKEN="))?.split("=")[1]};
     const softDelete = async(id : Number) => {
           
            if (!admin && !manager ) {return;}
            try{
                const csrfToken = getCsrfToken();
                const response = await fetch(`${API_URL}/api/soft-delete/order/${id}`,{
                    method : "DELETE",
                    credentials : "include",
                    headers : { "X-XSRF-TOKEN" : csrfToken ?? ""}
                });
                
                if(response.status === 401){
                    navigate("/login");
                    return;
                }
                
                const text = await response.json();
                if(response.status === 404 || response.status === 409){
                    setFailedMessage(text.message);
                    setTimeout(() => {
                     setFailedMessage("");
                    },3000);
                     return;
                }
                if(response.ok){
                    setSuccessMessage(text.message);
                    setTimeout(() => {
                        setSuccessMessage("");
                        window.location.reload();
                    },3000);
                }
                
            }catch(error){
                console.log(error);
            }
        }

return(
      <div>
        <div className="information-success">
        {successMessage && (
            <h1>{successMessage}</h1>
        )}
          </div>
          <div className="information-failed">
        {failedMessage && (
            <h1>{failedMessage}</h1>
        )}
        </div>
      
       {loading ? <p className="dash-loading ">Loading...</p> : ordersReceived ? (
       
        <div className="orders-container">
             <h1><ClipboardList size={15}/> All Orders</h1>
        <div className="searchBar">
            <form  role="search" onSubmit={(e) => {e.preventDefault();setPage(0);
                setSearch(prev => prev.trim());
            }}>
                <input  type="search" placeholder="search Orders" value={search}
                onChange={(e) => setSearch(e.target.value)}/>
                <button  type="submit"><Search size={16}/></button>
            </form>
        </div>
 

 <div className="page-size">
    <p>found : {totalElements}</p>
    <label>Size:</label>
    <select  value={pageSize}
    onChange={(e) => {setPageSize(Number(e.target.value));setPage(0);}}>
        <option value={10}>10</option>
        <option value={20}>20</option>
        <option value={50}>50</option>
        <option value={100}>100</option>
    </select>
    </div>

    <div className="table-container">
        <table className="orders-table">
         <thead>
     <tr>
    <th scope="col">Staus</th>
    <th scope="col">order number </th>
    <th scope="col">cusomer  </th>
    <th scope="col">amount</th>
    <th scope="col">order created</th>
     {user && (admin || manager) && (
          <th scope="col">Actions</th>
    )}
  
    </tr>
      </thead>
      <tbody>
        {ordersReceived.map((order : any) => (
    <tr key={order?.id} onClick={() => navigate(`/dashboard/order-details/${order.id}`)}>
    <td>{order?.deviceStatus}</td>
     <td>{order?.id}</td>
     <td>{order?.customerDto?.customerFirstName}</td>
     <td>{order?.deviceDto.length}</td>
    <td>{new Date(order?.createAt).toLocaleString("pl-PL")}</td>
    <td>
      {user && (admin || manager) && (
                <button type="button" className="order-delete" onClick={(e) => {e.stopPropagation();softDelete(order?.id)}}>Delete</button>
         )}
     </td>
    </tr>

    ))}
  </tbody>
</table>
  </div>
<div className="navigation">
    <button className="previous" disabled={page=== 0}
    onClick={() => setPage(prev => prev - 1)}>Previous</button>

    {Array.from({length : totalPages},(_,index) => (
        <button key={index} className={`btn ${page === index ? "previous" : "next"}`}
        onClick={() => setPage(index)}>{index + 1}</button>
    ))}
    <button className="next" disabled={page + 1 >=totalPages}
        onClick={() => setPage(prev => prev +1) }>Next</button>
</div>

        </div>
       ) :(
        <div className="dash-unable">
        <p>Unable to load orders information.</p>
        <button onClick={() => window.location.reload()}>Refresh Page</button>
        </div>
       ) }
      </div>
    );
}

export default AllOrders;