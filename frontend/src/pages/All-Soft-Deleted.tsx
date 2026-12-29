import { useEffect, useState } from "react";
import { API_URL } from "../../config";
import { Link, useNavigate } from "react-router-dom";
import { Search, Trash2 } from "lucide-react";


function AllSoftDelted(){

    const [successMessage,setSuccessMessage] = useState("");
    const [failedMessage,setFailedMessage] = useState("");
    const [user,setUser] = useState<any>(null);
    const [orders,setOrders] = useState<any>([]);
    const [page,setPage] = useState(0);
    const [pageSize,setPageSize] = useState(10);
    const [totalPages,setTotalPages] = useState(0);
    const [totalElements,setTotalElements] = useState(0);
    const [loading,setLoading] = useState(true);
    const navigate = useNavigate();
    const [search,setSearch] = useState("");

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
    const admin = user?.roleDto?.some((role : {role : String}) => role.role  === "ADMIN");
    const manager = user?.roleDto?.some((role : {role : String}) => role.role  === "MANAGER");


    useEffect(() => {
     const getOrders = async() => {
       
        try{
          const response = await fetch(`${API_URL}/api/soft-deleted?page=${page}&size=${pageSize}
            &search=${encodeURIComponent(search)}`,{
            credentials : "include"
          });

          if(response.status === 401){
            navigate("/login");
            return;
          }
          const data = await response.json();
          setOrders(data.content);
          setTotalPages(data.page.totalPages);
          setTotalElements(data.page.totalElements);
        }catch(error){
            console.log(error);
        }finally{
            setLoading(false);
        }
     }
     getOrders();
    },[navigate,page,pageSize,search]);

    const getCsrfToken = () => {return document.cookie.split("; ").find(row => row.startsWith("XSRF-TOKEN="))?.split("=")[1]};
    const revoverOrder = async(id : Number) => {
        if(!admin && !manager){return;}

        try{
            const csrfToken = getCsrfToken();
            const response = await fetch(`${API_URL}/api/recover-order/${id}`,{
                credentials : "include",
                method : "PUT",
                headers : {"X-XSRF-TOKEN" :  csrfToken ?? ""}
            });

            if(response.status === 401){
                navigate("/login");
                return;
            }

            const data = await response.json();
            if(response.status === 404){
                setFailedMessage(data.message);
                setTimeout(() => {
                    setFailedMessage("");
                    return;
                },3000);
            }
            if(response.ok){
                setSuccessMessage(data.message);
                setTimeout(() => {
                    setSuccessMessage("");
                    window.location.reload();
                },3000);
            }
        }catch(error){
            console.log(error);
        }
    };

    const hardDelete = async(id : Number) => {
         if(!admin && !manager){return;}
         try{
            const csrfToken = getCsrfToken();
            const response = await fetch(`${API_URL}/api/hard-delete/${id}`,{
                credentials : "include",
                method : "DELETE",
                headers : {"X-XSRF-TOKEN" : csrfToken ?? ""}
            });

            if(response.status === 401){
                navigate("/login");
                return;
            }
            const data = await response.json();
            console.log(response);
            if(response.status === 404){
                setFailedMessage(data.message);
                setTimeout(() => {
                    setFailedMessage("");
                },3000);
            }
            if(response.ok){
                setSuccessMessage(data.message);
                setTimeout(() => {
                    setSuccessMessage("");
                    window.location.reload();
                },3000);
            }
         }catch(error){
            console.log(error);
         }
    };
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

            {loading ? <p className="dash-loading">Loading....</p> : orders ? (
                <>
            <div className="orders-container">
                 <h1><Trash2 size={15}/> Deleted Orders</h1>
                  <div className="searchBar">
            <form role="search" onSubmit={(e) => {e.preventDefault();setPage(0);
                setSearch(prev => prev.trim());
            }}>
                <input  type="search" placeholder="search Orders" value={search}
                onChange={(e) => setSearch(e.target.value)}/>
                <button  type="submit"><Search size={16}/></button>
            </form>
            </div>
        </div>
 
 <div className="page-size">
    <p>found : {totalElements}</p>
    <label>Display:</label>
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
    <th scope="col">order No </th>
    <th scope="col">cusomer  </th>
    <th scope="col">amount</th>
    <th scope="col">order created</th>
     {user && (admin || manager) && (
    <th scope="col">Actions</th>
      )}
    </tr>
      </thead>
      <tbody>
        {orders.map((order : any) => (
    <tr key={order?.id} onClick={() => navigate(`/dashboard/order-details/${order.id}`)}>
    
    <td>{order?.deviceStatus}</td>
     <td>{order?.id}</td>
     <td>{order?.customerDto?.customerFirstName}</td>
     <td>{order?.deviceDto.length}</td>
    <td>{new Date(order?.createAt).toLocaleString("pl-PL")}</td>
  
         {user && (admin || manager) && (
            <>
            <td>
            <button type="submit" className="order-start"  onClick={(e) =>{e.stopPropagation();revoverOrder(order.id);} }>Receover Order</button>
            <button type="submit" className="order-delete" onClick={(e) => {e.stopPropagation();hardDelete(order.id);}}>Delete</button>
            </td>
            </>
         )}
   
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
                </>
            ) : (
                <div className="dash-unable">
        <p>Unable to load orders information.</p>
        <button onClick={() => window.location.reload()}>Refresh Page</button>
                </div>
            )}

        </div>
    );
}
export default AllSoftDelted;