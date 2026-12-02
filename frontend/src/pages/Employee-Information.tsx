import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { API_URL } from "../../config";


function EmployeeInformation(){


    const navigate = useNavigate();
    const [employee,setEmployee] = useState<any>(null);
    const {id} = useParams();
    const [failedText,setFailedText] = useState("");
    const [loading,setLoading] = useState(true);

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

    return(
        <div>
         {failedText && (
           <div>
        <h1>{failedText}</h1>
         <button onClick={() => navigate("/dashboard/all-employees")}> Return to Employee list </button>
           </div>
         )}   
         {loading ? <p>Loading...</p> : employee ? (
            <div>
                <p>{employee?.id}</p>
                <img src= {employee.picture ? `data${employee.pictureContentType};base64,${employee.picture}` : 
             "/no_image.png"} width={"200px"} height={"200px"} alt="no Image"/>
             <p>{employee?.firstName}</p>
             <p>{employee?.lastName}</p>
             <p>{employee?.email}</p>
             {employee?.deviceIntakeDto?.map((device : any ) => (
                <div key={device?.id}>
               <p>{device?.createAt && new Date(device.createAt).toLocaleString("pl-PL")}</p>     
              <p>{device?.deviceStatus}</p>
                </div>
             ))}
           
            </div>
         ) : (
            <div>
        <p>Unable to load this Page</p>
        <button onClick={() => window.location.reload()}>Refresh Page</button>
            </div>
         )}
        </div>
    )
}

export default EmployeeInformation;
