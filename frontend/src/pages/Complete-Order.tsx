import React, { useEffect, useState } from "react";
import { API_URL } from "../../config";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Search } from "lucide-react";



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

            
            formData.append("request",new Blob([JSON.stringify({
            materialUsedDto : completeOrder.map((item : any) => ({
                ...item,
                technicianNote : technicianNote
            }))
            })],{
                type : "application/json"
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
                    window.location.reload();
                },3000)
            }

        }catch(error){
            console.log(error);
        }
    }

  
    return(
        <div>
            {loading ? <p>Loading....</p> : material ? (
          <>   
          {successMessage && (
            <h1>{successMessage}</h1>
          )}
          {failedMessage && (
            <h1>{failedMessage}</h1>
          )}
        <div className="d-flex align-items-center gap-2 mb-3">
         <form className="hstack gap-2" role="search" onSubmit={(e) => {e.preventDefault(); setPage(0);
            setSearch(prev => prev.trim());
         }}>
            <input type="seatch" className="form-control" placeholder="search Material" value={search}
            onChange={(e) => setSearch(e.target.value)}/>
            <button className="btn-solid btn-icon theme-secondary" type="submit"><Search size={16}/></button>
             </form>  

             <h1>Found : {totalElements}</h1>
             <select className="form-select w-auto" value={pageSize} 
             onChange={(e) => {setPageSize(Number(e.target.value));setPage(0)} }>
        <option value={5}>5</option>
        <option value={10}>10</option>
        <option value={20}>20</option>
        <option value={50}>50</option>
        <option value={100}>100</option>
             </select>

        </div>
<table className="table">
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
    <tr key={materials?.id}>
      <td>
        <img src={material?.picture ? `data:${material.pictureContentType};base64,${material.picture}` : "/no_image.png"}
        width={"200px"} height={"200px"} alt="No Image"/>
        </td>  
      <td>{materials?.name}</td>
    <td>{materials?.amount} {material?.materialUnit}</td>
      <td> {materials?.packageSize} {materials?.packageUnit}</td>
      <td>  {materials?.price} {materials?.currency}</td>
      <td>
        {materials?.amount * materials?.packageSize} {materials?.packageUnit}
      </td>
      <td>
        <Link to={`/dashboard/all-materials/details/${materials.id}`}>Material Details</Link>
        <br/>
      
        <button className="btn btn-success" onClick={() => setCompleteOrder(prev => {
            if(prev.some((item : any) => item.materialsDto.id === materials.id)){
                return prev;
            }
            return [...prev,{
                materialsDto : {id : materials.id},
                amountUsed : 1,
                technicianNote : ""
            }]
        })}>{materials.amount <= 0 ? "Out of Stock" : completeOrder.some((item : any) => item.materialsDto.id === 
        materials.id) ? "Added" : "Add"}</button>
      </td>
   
    </tr>
      ))}
  </tbody>
</table>  
<div className="d-flex justify-content-center align-items-center gap-3 mt-3">

   <button className="btn btn-secondary" disabled={page === 0} onClick={() => setPage(prev => prev -1)}>Previous</button>

   {Array.from({length : totalPages},(_,index) => (
    <button key={index} className={`btn ${page === index ? "btn-primary" : "btn-outline-primary"}`}
    onClick={() => setPage(index)}>{index + 1}</button>
   ))}
    

   <button className="btn btn-secondary" disabled={page + 1 >= totalPages}
    onClick={() => setPage(prev => prev + 1)}>Next</button>

</div>
<div>
    <section className="card mt-4">
    <div className="card-body">
        <h4 className="card-title">Materials used</h4>
        <form onSubmit={completeOrderForm}>
        {completeOrder.map((item: any, index: number) => (
            <div key={`${item.materialsDto.id}`} className="border rounded p-3 mb-3">

            <h5>{material.find((m: any) => m.id === item.materialsDto.id)?.name}</h5>

                <label>Amount used</label>
                <input type="number"className="form-control" value={item.amountUsed} required min={1}
                    onChange={(e) => setCompleteOrder(prev =>prev.map((current: any, i: number) =>
                            i === index ? { ...current, amountUsed: e.target.value === "" ? ""
                                 :Number(e.target.value) } : current )
                    )} />

                <button className="btn btn-danger mt-2" onClick={() => setCompleteOrder(prev =>
                 prev.filter((_: any, i: number) => i !== index)  )} >
                    Remove </button>

                
            </div>
        ))}
            
                    <textarea className="form-control" value={technicianNote} required minLength={20} maxLength={1000}
                    onChange={(e) => setTechnicianNote(e.target.value)} placeholder="Technician Note"></textarea>
                        <button className="btn btn-success" type="submit">Complete Order</button>
        </form>
    </div>
</section>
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
        </div>
    )
}

export default CompletedOrder;