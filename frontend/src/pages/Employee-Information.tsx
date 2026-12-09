import { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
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
                    <table className="table">
  <thead>
    <tr>
      <th scope="col">picture</th>
      <th scope="col">firstName</th>
      <th scope="col">Last Name</th>
      <th scope="col">email</th>
      <th scope="col">device Intake</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><img src= {employee?.picture ? `data:${employee.pictureContentType};base64,${employee?.picture}` :
       "/no_image.png"} width={"200px"} height={"200px"} alt="no Image"/></td>
      <td>{employee?.firstName}</td>
      <td>{employee?.lastName}</td>
      <td>{employee?.email}</td>
      <td>
        <div >
           
  <select className="form-control" defaultValue=""
   onChange={(e) => navigate(`/dashboard/order-details/${e.target.value}`)}>
         <option value="" disabled>All device Intake</option>
         {employee?.deviceIntakeDto?.map((device : any) => (
        <option key={device?.id}  value={device?.id}>Details : {device?.id}</option>
         ))}
  </select>
        </div>
      </td>
    </tr>

  </tbody>
</table>    
                             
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
