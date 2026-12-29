import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../config";
import { Package, Search } from "lucide-react";


function AllMaterials(){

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
      const response = await fetch(`${API_URL}/api/all-materials?page=${page}&size=${pageSize}&search=${encodeURIComponent(search)}`,{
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
   const getCsrfToken = () => {return document.cookie.split("; ").find(row => row.startsWith("XSRF-TOKEN="))?.split("=")[1]};
   const materialDelivery = async(e : React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try{
       const csrfToken = getCsrfToken();
       const resposne = await fetch(`${API_URL}/api/material-delivery`,{
        credentials : 'include',
        method : "POST",
        headers : {"Content-Type" : "application/json", "X-XSRF-TOKEN" : csrfToken ?? ""},
    body: JSON.stringify({
    deliveryDto: delivery.map((item: any) => ({
        materials: {
            id: item.materials.id,
            deleted: false
        },
        amount: item.amount
    }))
})
       });
       
       if(resposne.status === 401 ){
        navigate("/login");
        return;
       }

      const text  = await resposne.json();

      if(resposne.status === 400){
                setFailedMessage(text.message);
        setTimeout(() => {
            setFailedMessage("");
        },3000);
      }
       if(resposne.status === 404){
        setFailedMessage(text.message);
        setTimeout(() => {
            setFailedMessage("");
        },3000);
       }
   
       if(resposne.ok){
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
         {loading ? <p className="dash-loading">Loading...</p> : materials ? (
           <>
       <div className="orders-container">
        <h1><Package size={15}/>All Materials</h1>
          <div className="searchBar">
             <form  role="search" onSubmit={(e) => {e.preventDefault(); setPage(0);
                setSearch(prev => prev.trim());
             }}>
          <input  type="search" placeholder="Search materials" value={search}
          onChange={(e) => setSearch(e.target.value)} />
          <button type="submit"><Search size={16}/> </button>
        </form>
        </div>

         <div className="page-size">
        <p>Found : {totalElements}</p>
        <label>Size:</label>
         <select value={pageSize}
           onChange={(e) => {setPageSize(Number(e.target.value));setPage(0); }} >    
        <option value={10}>10</option>
        <option value={20}>20</option>
        <option value={50}>50</option>
        <option value={100}>100</option>
    </select>
    </div>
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
                    width={"60px"}height={"60px"} alt="no Image" />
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
                      <Link to={`/dashboard/all-materials/delivery-material/${material.id}`} className="order-complete"
                      onClick={(e) => {e.stopPropagation();}}>
                      Delivery History</Link>
                        {user && (admin || manager) && (
                            <>
                        <Link
                        className="order-update" to={`/dashboard/all-materials/update-material/${material.id}`} 
                        onClick={(e) => {e.stopPropagation();}}>Update</Link>

                            <button className="order-start" 
                            onClick={(e) => {e.stopPropagation();setDelivery(prev => { 
                                if(prev.some((item : any) => item.materials.id === material.id)){
                                    return prev;
                                }
                                return[...prev,{
                                    materials : {id : material.id},
                                    amount : 0

                                }]
                            })}}>{delivery.some((item : any) => item.materials.id === material.id) ? "Added" : "ADD"}</button>
                        </>
                        )}
                    </div>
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
 <section className="material-select">
        <h4 >Choosen Material</h4>
        <form onSubmit={materialDelivery}>
        {delivery.map((item: any, index: number) => (
            <div key={`${item.materials.id}`} >

            <h5>{materials.find((m: any) => m.id === item.materials.id)?.name}</h5>

                <label>currenct amount {materials.find((m : any) => m?.id === item.materials.id)?.amount} </label>
 
                <input type="number" value={item.amount} required min={0}
                    onChange={(e) => setDelivery(prev =>prev.map((current: any, i: number) =>
                            i === index ? { ...current, amount: e.target.value === "" ? ""
                                 :Number(e.target.value) } : current )
                    )} />
 
                <button onClick={() => setDelivery(prev =>
                 prev.filter((_: any, i: number) => i !== index)  )} >
                    Remove </button>

                
            </div>
        ))}
        <button className="order-procces"    type="submit">Complete Order</button>
        </form>
    
</section>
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
);
}
export default AllMaterials;