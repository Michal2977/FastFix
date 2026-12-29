import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../config";
import { Package, Search } from "lucide-react";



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
         {loading ? <p className="dash-loading"> Loading...</p> : materials ? (
           <>
         <div className="orders-container">
             <h1><Package size={15}/>Deleted Materials</h1>
              <div className="searchBar">
             <form role="search" onSubmit={(e) => {e.preventDefault(); setPage(0);
          setSearch(prev => prev.trim());
             }}>
          <input type="search" placeholder="Search materials" value={search}
          onChange={(e) => setSearch(e.target.value)} />
          <button type="submit">  <Search size={16}/> </button>
        </form>
        </div>
        </div>

         <div className="page-size">
        <p>Found : {totalElements}</p>
         <label>size:</label>
         <select  value={pageSize}
           onChange={(e) => {setPageSize(Number(e.target.value));setPage(0); }} >    
        <option value={10}>10</option>
        <option value={20}>20</option>
        <option value={50}>50</option>
        <option value={100}>100</option>
    </select>
</div>
     <div className="table-container">
    <table className="orders-table">
        <thead >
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

            <tr key={material?.id} onClick={() => navigate(`/dashboard/all-materials/details/${material.id}`)}>
                <td>
                    <img src= {material.picture ? `data:${material.pictureContentType};base64,${material.picture}` : "/no_image.png"}
                    width={"70px"}height={"70px"} alt="no Image" />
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
                       <Link to={`/dashboard/all-materials/delivery-material/${material.id}`}
                       onClick={(e) => {e.stopPropagation();}} className="order-conversation">Delivery History</Link>

                        {user && (admin || manager) && (
                        <Link  to={`/dashboard/all-materials/update-material/${material.id}`}
                        onClick={(e) => {e.stopPropagation();}} className="order-complete">Update</Link>
                        )}
               
                </td>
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
   
        ) : (
            <div className="dash-unable">
                <p>Unable to materials information</p>
                <button onClick={() => window.location.reload()}>
                    Refresh Page
                </button>
            </div>
        )}
    </>
    )
}
export default AllDeletedMaterials;