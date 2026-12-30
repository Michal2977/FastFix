import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../config";
import { Search, Truck } from "lucide-react";



function MaterialDelivery(){

    const [deliveryHistory,setDeliveryHistory] = useState<any>([]);
    const navigate = useNavigate();
    const {id} = useParams();
    const [loading,setLoading] = useState(true);
    const [page,setPage] = useState(0);
    const [pageSize,setPageSize] = useState(10);
    const [totalPages,setTotalPages] = useState(0);
    const [totalElements,setTotalElements] = useState(0);
    const [search,setSearch] = useState("");

    useEffect(() => {
    const getDeliveryHistory = async()=> {
        try{
            const response = await fetch(`${API_URL}/api/delivery-material/${id}?page=${page}&size=${pageSize}&search=${encodeURIComponent(search)}`,{
                credentials : 'include'
            });

            if(response.status === 401){
                navigate("/login");
                return;
            }

            const data = await response.json();
            setDeliveryHistory(data.content);
            setTotalPages(data.page.totalPages);
            setTotalElements(data.page.totalElements);
        }catch(error){
            console.log(error);
        }finally{
            setLoading(false);
        }
    }
    getDeliveryHistory();
    },[navigate,id,page,pageSize,search]);

    return(
     
        <div>
            {loading ? <p className="dash-loading">Loading...</p> : deliveryHistory ? (
                <>
        <div className="orders-container">
            <h1><Truck size={15}/>Material Delivery History</h1>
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
        <p>Found : {totalElements}</p>
        <select   value={pageSize} 
        onChange={(e) => {setPageSize(Number(e.target.value));setPage(0);}}>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
             <option value={100}>100</option>
        </select>
          </div>
                {deliveryHistory.length === 0 ? (
                    <p className="delivery-empty">No Delivery History </p>
                ) : (
                    <>
                        <div className="table-container">
                    <table className="orders-table">
                <thead>
                <tr>
                <th scope="col">Number</th>
                <th scope="col">Date</th>
                <th scope="col">Amount </th>
                <th scope="col">firstName</th>
                <th scope="col">lastName</th>
                <th scope="col">Email</th>
                <th scope="col">Action</th>
                 </tr>
                </thead>
               <tbody>
                {deliveryHistory.map((delivery : any) => (
                <tr key={delivery.id} onClick={() => navigate(`/dashboard/delivery-details/${delivery.id}`)}>
                <td>{delivery.id}</td>
                  <td>{new Date(delivery.deliveredAt).toLocaleString("pl-PL")}</td>
                 <td>{delivery?.amount}</td>
                <td>{delivery?.userDto?.firstName}</td>
                <td>{delivery?.userDto?.lastName}</td>
                 <td>{delivery?.userDto?.email}</td>
                  <td><Link to={`/dashboard/delivery-details/${delivery.id}`} className="order-complete">Details</Link></td>

             </tr>
                ))}
  </tbody>
</table>
</div>
<div className="navigation">

    <button  className="previous"  disabled={page === 0} onClick={() => setPage(prev => prev - 1)}>
        Previous
    </button>
  
    {Array.from({length : totalPages},(_, index) => (
        <button key={index} className={`btn ${page === index ? "previous" : "next"}`}
        onClick={() => setPage(index)}>{index + 1}</button>
    ))}

    <button className="next"  disabled={page + 1 >= totalPages}
        onClick={() => setPage(prev => prev + 1)}> Next</button>

</div>
</>
                 )}
                </>
            ) : (
                <div className="dash-unable">
                <p>Unable to delivery information</p>
                <button onClick={() => window.location.reload()}>
                    Refresh Page
                </button>
                </div>
            )}
        </div>
        
    )
}
export default MaterialDelivery;