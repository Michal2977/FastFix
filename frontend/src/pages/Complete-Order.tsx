import React, { useEffect, useState } from "react";
import { API_URL } from "../../config";
import {  useNavigate, useParams } from "react-router-dom";
import { Package, Search } from "lucide-react";
import "../styles/Complete-Orders.css";



function CompletedOrder(){

    const [material,setMaterial] = useState<any>([]);
    const [user,setUser] = useState<any>(null);
    const [loading,setLoading] = useState(true);
    const [page,setPage] = useState(0);
    const [pageSize,setPageSize] = useState(5);
    const [totalPages,setTotalPages] = useState(0);
    const [totalElements,setTotalElements] = useState(0);
    const [search,setSearch] = useState("");
    const [completeOrder,setCompleteOrder] = useState<any []>([]);
    const [successMessage,setSuccessMessage] = useState("");
    const [failedMessage,setFailedMessage] = useState("");
    const [technicianNote,setTechnicianNote] = useState<string>("");
    const {id} = useParams();
    const navigate = useNavigate();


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

    const admin = user?.roleDto?.some((role : {role : String}) => role.role === "ADMIN");
    const technican = user?.roleDto?.some((role :{role : String}) => role.role ===  "TECHNICIAN");

    useEffect(() => {
     const getMaterails = async() => {
         if(!admin && !technican) return; 
        try{
           
            const response = await fetch(`${API_URL}/api/all-materials?page=${page}&size=${pageSize}&search=${encodeURIComponent(search)}`,{
                credentials : "include"
            })
            

             const data = await response.json();
             setMaterial(data.content);
             setTotalPages(data.page.totalPages);
             setTotalElements(data.page.totalElements);

        }catch(error){
            console.log(error);
        }finally{
            setLoading(false);
        }
     }
     getMaterails();
    },[admin,technican,page,pageSize,search]);

    const getCsrfToken = () => {return document.cookie.split("; ").find(row => row.startsWith("XSRF-TOKEN="))?.split("=")[1]};

    const completeOrderForm = async(e : React.SyntheticEvent<HTMLFormElement>) => {
         e.preventDefault();
        try{

            const csrfToken = getCsrfToken();
            const formData = new FormData();

formData.append("request", new Blob([JSON.stringify({
    materialUsedDto: completeOrder.map((item: any) => ({
        ...item,
        technicianNote: technicianNote,
        materialsDto: {
            ...item.materialsDto,
            deleted: false
        }
    }))
})], {
    type: "application/json"
}));

            const response = await fetch(`${API_URL}/api/complete-order/${id}`,{
                credentials : "include",
                method : "PUT",
                headers : {"X-XSRF-TOKEN" : csrfToken ?? ""  },
                body : formData
            });

            if(response.status === 401){
                navigate("/login");
                return;
            }

            const text = await response.json();

                if(response.status === 404){
                setFailedMessage(text.message);
                setTimeout(() => {
                    setFailedMessage("");
                },3000);
            }
            if(response.ok){
                setSuccessMessage(text.message);
                setTimeout(() => {
                    setSuccessMessage("");
                    navigate("/dashboard/in-progress-orders");
                },3000)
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
            {loading ? <p className="dash-loading">Loading....</p> : material ? (
          <>   

        <div className="orders-container">
           <h1><Package size={15}/>All Materials</h1>
            <div className="searchBar">
         <form  role="search" onSubmit={(e) => {e.preventDefault(); setPage(0);
            setSearch(prev => prev.trim());
         }}>
            <input type="seatch" placeholder="search Material" value={search}
            onChange={(e) => setSearch(e.target.value)}/>
            <button  type="submit"><Search size={16}/></button>
             </form>  
       </div>
       
         <div className="page-size">
        <p>Found : {totalElements}</p>
        <label>Size:</label>
        <select  value={pageSize} 
        onChange={(e) => {setPageSize(Number(e.target.value));setPage(0)} }>
        <option value={5}>5</option>
        <option value={10}>10</option>
        <option value={20}>20</option>
        <option value={50}>50</option>
        <option value={100}>100</option>
             </select>
       </div>
        </div>
        <div className="table-container">
<table className="orders-table">
  <thead>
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
    {material?.map((materials : any) => (
    <tr key={materials?.id} onClick={() => navigate(`/dashboard/all-materials/details/${materials.id}`)}>
      <td>
        <img src={materials?.picture ? `data:${materials.pictureContentType};base64,${materials.picture}` : "/no_image.png"}
        width={"70px"} height={"70px"} alt="No Image"/>
        </td>  
      <td>{materials?.name}</td>
    <td>{materials?.amount} {materials?.materialUnit}</td>
      <td> {materials?.packageSize} {materials?.packageUnit}</td>
      <td>  {materials?.price} {materials?.currency}</td>
      <td>
        {materials?.amount * materials?.packageSize} {materials?.packageUnit}
      </td>
      <td>
        <button className="order-start" onClick={(e) => {e.stopPropagation(); setCompleteOrder(prev => {
            if(prev.some((item : any) => item.materialsDto.id === materials.id)){
                return prev;
            }
            return [...prev,{
                materialsDto : {id : materials.id},
                amountUsed : 1,
                technicianNote : ""
            }]
        })}}>{materials.amount <= 0 ? "Out of Stock" : completeOrder.some((item : any) => item.materialsDto.id === 
        materials.id) ? "Added" : "Add"}</button>
      </td>
   
    </tr>
      ))}
  </tbody>
</table>  
</div>

<div className="navigation">
   <button className="previous" disabled={page === 0} onClick={() => setPage(prev => prev -1)}>Previous</button>
   {Array.from({length : totalPages},(_,index) => (
    <button key={index} className={`btn ${page === index ? "previous" : "next"}`}
    onClick={() => setPage(index)}>{index + 1}</button>
   ))}
   <button className="next" disabled={page + 1 >= totalPages}
    onClick={() => setPage(prev => prev + 1)}>Next</button>

</div>
<div>
    <section className="material-used">
         <h4 >Materials used</h4>
        <form onSubmit={completeOrderForm}>
        {completeOrder.map((item: any, index: number) => (
            <div key={`${item.materialsDto.id}`} >

            <h5>{material.find((m: any) => m.id === item.materialsDto.id)?.name}</h5>

                <label>Amount used</label>
                <input type="number" value={item.amountUsed} required min={1}
                    onChange={(e) => setCompleteOrder(prev =>prev.map((current: any, i: number) =>
                            i === index ? { ...current, amountUsed: e.target.value === "" ? ""
                                 :Number(e.target.value) } : current )
                    )} />

                <button   onClick={() => setCompleteOrder(prev =>
                 prev.filter((_: any, i: number) => i !== index)  )} >
                    Remove </button>

                
            </div>
        ))}
                    <textarea  value={technicianNote} required minLength={20} maxLength={1000}
                    onChange={(e) => setTechnicianNote(e.target.value)} placeholder="Technician Note"></textarea>
                    <button  type="submit">Complete Order</button>
        </form>
    
</section>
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
        </div>
    )
}

export default CompletedOrder;