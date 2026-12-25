import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../config";
import { Search } from "lucide-react";



function AllDeletedMaterials(){

   const [materials,setMaterials] = useState<any>([]);
   const navigate = useNavigate();
   const [loading,setLoading] = useState(true);
   const [successMessage,setSuccessMessage] = useState("");
   const [failedMessage,setFailedMessage] = useState("");
   const {id} = useParams();
   const [user,setUser] = useState<any>(null);
   const [page,setPage] = useState(0);
   const [pageSize,setPageSize] = useState(10);
   const [totalPages,setTotalPages] = useState(0);
   const [search,setSearch] = useState("");
   const [totalElements,setTotalElements] = useState(0);
   const [delivery,setDelivery] = useState<any []>([]);

   useEffect(() => {
       const getMaterials = async() => {
           try{
         const response = await fetch(`${API_URL}/api/deleted-materials?page=${page}&size=${pageSize}&search=${encodeURIComponent(search)}`,{
               credentials : "include"
           });
           if(response.status === 401){
               navigate("/login");
               return;
           }
           
           const data = await response.json();
           setMaterials(data.content);
           setTotalPages(data.page.totalPages);
           setTotalElements(data.page.totalElements);
           } catch(error){
               console.log(error);
           }finally{
               setLoading(false);
           }
       }
       getMaterials();
      },[navigate,page,pageSize,search]);

      useEffect(() => {
          const getUser = async() => {
              const response = await fetch(`${API_URL}/api/auth/account-information`,{
                  credentials : "include"
              });
              const data = await response.json();
              setUser(data);
          }
          getUser();
         },[]);
         
   const admin = user?.roleDto?.some((role : {role : String}) => role.role === "ADMIN");
   const manager = user?.roleDto?.some(( role : {role : String}) => role.role === "MANAGER");
    return(
       

              <>
        {successMessage && (
            <h1>{successMessage}</h1>
        )}
         {failedMessage && (
            <h1>{failedMessage}</h1>
        )}
         {loading ? <p>Loading...</p> : materials ? (
           <>
       <div className="d-flex align-items-center gap-2 mb-3">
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
         <label>Display:</label>
         <select className="form-select w-auto" value={pageSize}
           onChange={(e) => {setPageSize(Number(e.target.value));setPage(0); }} >    
        <option value={10}>10</option>
        <option value={20}>20</option>
        <option value={50}>50</option>
        <option value={100}>100</option>
    </select>
</div>
      <div className="table-responsive">
    <table className="table table-striped table-hover table-bordered align-middle">
        <thead className="table-dark">
            <tr>
                <th>Picture</th>
                <th>Name</th>
                <th>Amount</th>
                <th>Package size</th>
                <th>Price</th>
                <th>Total quantity</th>
                <th>Actions</th>
            </tr>
        </thead>

        <tbody>
            {materials.map((material : any) => (

            <tr key={material?.id}>
                <td>
                    <img src= {material.picture ? `data:${material.pictureContentType};base64,${material.picture}` : "/no_image.png"}
                    width={"200px"}height={"200px"} alt="no Image" />

    
                </td>

                <td>{material?.name}</td>

                <td>
                    {material?.amount} {material?.materialUnit}
                </td>

                <td>
                    {material?.packageSize} {material?.packageUnit}
                </td>

                <td>
                    {material?.price} {material?.currency}
                </td>

                <td>
                    {material?.amount * material?.packageSize} {material?.packageUnit}
                </td>

                <td>
                    <div className="d-flex gap-2">
                        <>
                        <Link
                            className="btn btn-primary btn-sm"
                            to={`/dashboard/all-materials/details/${material.id}`}
                        > Details </Link>
 
                        <Link to={`/dashboard/all-materials/delivery-material/${material.id}`}>Delivery History</Link>
                        </>
     

                        {user && (admin || manager) && (
                            <>
                            <Link
                                className="btn btn-warning btn-sm"
                                to={`/dashboard/all-materials/update-material/${material.id}`}
                            >Update</Link>
                        </>
                        )}
                    </div>
                </td>
            </tr>
              ))}
        </tbody>
    </table>
</div>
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
   
        ) : (
            <>
                <p>Unable to materials information</p>
                <button onClick={() => window.location.reload()}>
                    Refresh Page
                </button>
            </>
        )}
    </>
    )
}
export default AllDeletedMaterials;