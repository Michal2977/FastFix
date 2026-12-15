import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../config";
import { Search } from "lucide-react";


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
      const response = await fetch(`${API_URL}/api/all-materials?page=${page}&size=${pageSize}
        &search=${encodeURIComponent(search)}`,{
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
        body : JSON.stringify({
            deliveryDto : delivery
        })
       });
       if(resposne.status === 401){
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
                            <br/>
                            <button className="btn btn-success"
                            onClick={() => setDelivery(prev => {
                                if(prev.some((item : any) => item.materials.id === material.id)){
                                    return prev;
                                }
                                return[...prev,{
                                    materials : {id : material.id},
                                    amount : 0

                                }]
                            })}>{delivery.some((item : any) => item.materials.id === material.id) ? "Added" : "ADD"}</button>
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
 <section className="card mt-4">
    <div className="card-body">
        <h4 className="card-title">Choosen Materail</h4>
        <form onSubmit={materialDelivery}>
        {delivery.map((item: any, index: number) => (
            <div key={`${item.materials.id}`} className="border rounded p-3 mb-3">

            <h5>{materials.find((m: any) => m.id === item.materials.id)?.name}</h5>

                <label>currenct amount {materials.find((m : any) => m?.id === item.materials.id)?.amount} </label>
 
                <input type="number"className="form-control" value={item.amount} required min={0}
                    onChange={(e) => setDelivery(prev =>prev.map((current: any, i: number) =>
                            i === index ? { ...current, amount: e.target.value === "" ? ""
                                 :Number(e.target.value) } : current )
                    )} />
 
                <button className="btn btn-danger mt-2" onClick={() => setDelivery(prev =>
                 prev.filter((_: any, i: number) => i !== index)  )} >
                    Remove </button>

                
            </div>
        ))}
                        <button className="btn btn-success" type="submit">Complete Order</button>
        </form>
    </div>
</section>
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
);
}
export default AllMaterials;