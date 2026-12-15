import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../config";
import { Search } from "lucide-react";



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
            {loading ? <p>Loading...</p> : deliveryHistory ? (
                <>
                <form className="hstack gap-2" role="search" onSubmit={(e) => {e.preventDefault(); setPage(0);
                setSearch(prev => prev.trim());
             }}>
          <input className="form-control" type="search" placeholder="Search materials" value={search}
          onChange={(e) => setSearch(e.target.value)} />
          <button className="btn-solid btn-icon theme-secondary" type="submit">
            <Search size={16}/>
          </button>
        </form>
        <h1>Found : {totalElements}</h1>
        <select  className="form-select w-auto"  value={pageSize} 
        onChange={(e) => {setPageSize(Number(e.target.value));setPage(0);}}>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
             <option value={100}>100</option>
        </select>
          
                {deliveryHistory.length === 0 ? (
                    <p>No Delivery History </p>
                ) : (
                    <>
                    <table className="table">
                <thead>
                <tr>
                 <th scope="col">Number</th>
                 <th scope="col">Date</th>
                <th scope="col">Amount </th>
                <th scope="col">firstName</th>
                <th scope="col">lastName</th>
                <th scope="col">Email</th>
                 <th scope="col">Details</th>
                 </tr>
                </thead>
               <tbody>
                {deliveryHistory.map((delivery : any) => (
                <tr key={delivery.id}>
                <td>{delivery.id}</td>
                  <td>{new Date(delivery.deliveredAt).toLocaleString("pl-PL")}</td>
                 <td>{delivery?.amount}</td>
                <td>{delivery?.userDto?.firstName}</td>
                <td>{delivery?.userDto?.lastName}</td>
                 <td>{delivery?.userDto?.email}</td>
                  <td><Link to={`/dashboard/delivery-details/${delivery.id}`}>Details</Link></td>

             </tr>
                ))}
  </tbody>
</table>
<div className="d-flex justify-content-center align-items-center gap-3 mt-3">

    <button  className="btn btn-secondary"  disabled={page === 0} onClick={() => setPage(prev => prev - 1)}>
        Previous
    </button>
  
    {Array.from({length : totalPages},(_, index) => (
        <button key={index} className={`btn ${page === index ? "btn-primary" : "btn-outline-primary"}`}
        onClick={() => setPage(index)}>{index + 1}</button>
    ))}

    <button className="btn btn-secondary"  disabled={page + 1 >= totalPages}
        onClick={() => setPage(prev => prev + 1)}> Next</button>

</div>
</>

                 )}
                </>
            ) : (
                <>
                <p>Unable to delivery information</p>
                <button onClick={() => window.location.reload()}>
                    Refresh Page
                </button>
                </>
            )}
        </div>
        
    )
}
export default MaterialDelivery;