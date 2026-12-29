import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { API_URL } from "../../config";
import { UserRound } from "lucide-react";
import "../styles/Employee-Information.css";


function EmployeeInformation(){


    const navigate = useNavigate();
    const [employee,setEmployee] = useState<any>(null);

    const {id} = useParams();
    const [failedText,setFailedText] = useState("");
    const [loading,setLoading] = useState(true);
    const [terminationReason,setTerminationReason] = useState("");

    const [successMessage,setSuccessMessage] = useState("");
        const [user,setUser] = useState<any>();




  
    useEffect(() => {
    const getEmployee = async() => {
        try{
            const response = await fetch(`${API_URL}/api/get-employee/${id}`,{
             credentials : "include"
            });
            if(response.status === 401){
                navigate("/login");
                return;
            }

            const data = await response.json();
            setEmployee(data);
            if(response.status === 404){
                setFailedText(data.message);
            }
        }catch(error){
            console.log(error);
        }finally{
            setLoading(false);
        }
    }

    getEmployee();

    },[navigate]);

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
    const admin = user?.roleDto?.some((role : {role : string}) => role.role === "ADMIN");
    const manager = user?.roleDto?.some((role : {role : string}) => role.role === "MANAGER");
    
    const getCsrfToken = () => {return document.cookie.split("; ").find(row => row.startsWith("XSRF-TOKEN="))?.split("=")[1]};


    const recoverEmployee = async(e : React.SyntheticEvent<HTMLFormElement>) =>{
      e.preventDefault();
      if(!user || (!admin && !manager)){
        navigate("/login");
        return;
      }
      try{
        const csrfToken = getCsrfToken();
        const response = await fetch(`${API_URL}/api/recover-employee/${employee.id}`,{
          credentials : "include",
          method : "PUT",
          headers : {"X-XSRF-TOKEN" : csrfToken ?? ""}

        });

        if(response.status === 401){
        navigate("/login");
        return;
        }
        const text = await response.json();

        if(response.ok){
          setSuccessMessage(text.message);
          setEmployee((prev : any) => prev ? {
          ...prev,fired : false,
          terminationReason
          } : prev);
          setTimeout(() => {
            setSuccessMessage("");
          },3000);
        }
      }catch(error){
        console.log(error);
      }
    }
    const terminateEmployee = async(e : React.SyntheticEvent<HTMLFormElement>) => {
      e.preventDefault();
    if(!user || (!admin && !manager)){
      navigate("/login");
      return;
    }
      try{
       const csrfToken = getCsrfToken();
       const response = await fetch(`${API_URL}/api/fire-employee/${employee.id}`,{
        credentials : "include",
        method : "PUT",
        headers : {"Content-Type" : "application/json", "X-XSRF-TOKEN" : csrfToken ?? ""},
        body : JSON.stringify({terminationReason})
       });

       if(response.status === 401){
        navigate("/login");
        return;
       }
       const text = await response.json();
          
       if(response.ok){
        setSuccessMessage(text.message);
        setEmployee((prev: any) => prev ? {
          ...prev,fired : true,
          terminationReason
        } : prev);
        setTimeout(() => {
          setSuccessMessage("");
          setTerminationReason("");
        },3000);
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
        {failedText && (
            <h1>{failedText}</h1>
        )}
        </div>
        <div className="dash-unable">
        {failedText && (
        <button onClick={() => navigate("/dashboard/all-employees")}> Return to Employee list </button>
        )}
        </div>   
          

         {loading ? <p className="dash-loading">Loading...</p> : employee ? (
      <div className="employe-inf">
     <h1><UserRound size={15}/>Employee Information</h1>
      <img src= {employee?.picture ? `data:${employee.pictureContentType};base64,${employee?.picture}` :
       "/no_image.png"}  alt="no Image"/>
<input type="text" value={employee?.firstName ?? ""} readOnly />
<input type="text" value={employee?.lastName ?? ""} readOnly />
<input type="email" value={employee?.email ?? ""} readOnly />
      {employee?.fired === true ?(
        <div className="account-terminated">
           <p>Employee has been terminated</p>
           <textarea  value={employee?.terminationReason ?? ""} readOnly/>
           </div>
       ) : (
        <p className="account-active">Account Active</p>
       )}
       
      {user && (admin || manager) && (
        <> 
        {employee?.fired === false &&  (
         <form onSubmit={terminateEmployee}>
          <textarea placeholder="terminate reason(optional)" value={terminationReason} maxLength={100} 
          onChange={(e) => setTerminationReason(e.target.value)}></textarea>
          <button type="submit" className="terminate" >Termiante employee</button>
        </form>
        )}
        {employee?.fired === true && (
          <form onSubmit={recoverEmployee}>
          <button type="submit" className="recover">Recover Employee</button>
          </form>
        )}
       </>
      )}
  
  <select  defaultValue=""
   onChange={(e) => navigate(`/dashboard/order-details/${e.target.value}`)}>
         <option value="" disabled>All device Intake</option>
         {employee?.deviceIntakeDto?.map((device : any) => (
        <option key={device?.id}  value={device?.id}>Details : {device?.id}</option>
         ))}
  </select>
        
            </div>
         ) : (
            <div className="dash-unable">
        <p>Unable to load this Page</p>
        <button onClick={() => window.location.reload()}>Refresh Page</button>
            </div>
         )}
        </div>
    )
}

export default EmployeeInformation;
