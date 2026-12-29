import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../../config";
import { Archive, Search } from "lucide-react";



function ClosedOrders(){
    const [orders,setOrders] = useState<any>([]);
    const [loading,setLoading] = useState(true);
    const navigate = useNavigate();
    const [page,setPage] = useState(0);
    const [pageSize,setPageSize] = useState(10);
    const [totalPages,setTotalPages] = useState(0);
    const [totalElements,setTotalElements] = useState(0);
     const [failedMessage,setFailedMessage] = useState("");
    const [successMessage,setSuccessMessage] = useState("");
    const [search,setSearch] = useState("");
    const [user,setUser] = useState<any>(null);
    
      useEffect(() => {
        const findOrders = async() => {
            try{
                const response = await fetch(`${API_URL}/api/closed-orders?page=${page}
                    &size=${pageSize}&search=${encodeURIComponent(search)}`,{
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
       findOrders();
    },[navigate,page,pageSize,search]);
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
       {loading ? <p className="dash-loading">Loading...</p> : orders ? (
        <>

        <div className="orders-container">
            <h1><Archive size={15}/>Closed Orders</h1>
             <div className="searchBar">
            <form  role="search" onSubmit={(e) => {e.preventDefault();setPage(0);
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
    <select value={pageSize}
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
    <th scope="col">Action</th>
   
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
    <td>
       <Link to={`/dashboard/order-details/${order.id}`} className="order-complete">Details</Link>  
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

        </>
       ) :(
        <div className="dash-unable">
        <p>Unable to load orders information.</p>
        <button onClick={() => window.location.reload()}>Refresh Page</button>
        </div>
       ) }
      

        </div>
    )
}

export default ClosedOrders;