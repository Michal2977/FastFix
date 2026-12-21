import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../../config";
import { Search } from "lucide-react";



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
            <div>
        {failedMessage && (
            <p>{failedMessage}</p>
        )}
        {successMessage && (
            <p>{successMessage}</p>
        )}
       {loading ? <p>Loading...</p> : orders ? (
        <>

        <div className="d-flex align-items-center gap-2 mb-3">
            <form className="hstack gap-2" role="search" onSubmit={(e) => {e.preventDefault();setPage(0);
                setSearch(prev => prev.trim());
            }}>
                <input className="form-control" type="search" placeholder="search Orders" value={search}
                onChange={(e) => setSearch(e.target.value)}/>
                <button className="btn-solid btn-icon theme-secondary" type="submit"><Search size={16}/></button>
            </form>
        </div>
 

    <p>found : {totalElements}</p>
    <label>Display:</label>
    <select className="form-select w-auto" value={pageSize}
    onChange={(e) => {setPageSize(Number(e.target.value));setPage(0);}}>
        <option value={10}>10</option>
        <option value={20}>20</option>
        <option value={50}>50</option>
        <option value={100}>100</option>
    </select>
        <table className="table">
         <thead>
     <tr>
    <th scope="col">Staus</th>
    <th scope="col">order number </th>
    <th scope="col">cusomer  </th>
    <th scope="col">amount</th>
    <th scope="col">order created</th>
    <th scope="col">Actions</th>
    </tr>
      </thead>
      <tbody>
        {orders.map((order : any) => (
    <tr key={order?.id}>
    
    <td>{order?.deviceStatus}</td>
     <td>{order?.id}</td>
     <td>{order?.customerDto?.customerFirstName}</td>
     <td>{order?.deviceDto.length}</td>
    <td>{new Date(order?.createAt).toLocaleString("pl-PL")}</td>
    <td>
         <Link to={`/dashboard/order-details/${order.id}`}>Detials</Link>
    </td>
    </tr>
   
    ))}
  </tbody>
</table>
<div className="d-flex justify-content-center align-items-center gap-3 mt-3">
    <button className="btn btn-secondary" disabled={page=== 0}
    onClick={() => setPage(prev => prev - 1)}>Previous</button>

    {Array.from({length : totalPages},(_,index) => (
        <button key={index} className={`btn ${page === index ? "btn-primary" : "btn-outline-primary"}`}
        onClick={() => setPage(index)}>{index + 1}</button>
    ))}
    <button className="btn btn-secondary" disabled={page + 1 >=totalPages}
        onClick={() => setPage(prev => prev +1) }>Next</button>
</div>

        </>
       ) :(
        <>
        <p>Unable to load orders information.</p>
        <button onClick={() => window.location.reload()}>Refresh Page</button>
        </>
       ) }
      </div>

        </div>
    )
}

export default ClosedOrders;