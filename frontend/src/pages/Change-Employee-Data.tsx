import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../config";
import { UserRound } from "lucide-react";




function ChangeEmployeeData(){


    const navigate = useNavigate();
    const [employee,setEmployee] = useState<any>(null);
    const [successMessage,setSuccessMessage] = useState("");
    const [failedText,setFailedText] = useState("");
    const [failedMessage,setFailedMessage] = useState("");
    const {id} = useParams();
    const [loading,setLoading] = useState(true);
    const [file,setFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);


    const getCsrfToken = () => {return document.cookie.split("; ").find(row => row.startsWith("XSRF-TOKEN="))?.split("=")[1]};
    const changeData = async(e: React.SyntheticEvent<HTMLFormElement>) => {
       e.preventDefault();
       try{
        const formData = new FormData();

        formData.append("request",new Blob([
            JSON.stringify(employee)
        ],{type : "application/json"}));

        if(file){
            formData.append("file",file);
        }

        const csrfToken  = getCsrfToken();

        const response = await fetch(`${API_URL}/api/change-employee/${id}`,{
            credentials : "include",
            method : "PUT",
            headers : {"X-XSRF-TOKEN" : csrfToken ?? ""},
            body : formData
        });
        if(response.status === 401){
            navigate("/login");
            return;
        }

        const text = await response.json();
        if(response.ok){
            setSuccessMessage(text.message);
            setTimeout(() => {
                setSuccessMessage("");
                window.location.reload();
            },3000);
            if(fileInputRef.current){
                fileInputRef.current.value = "";
                setFile(null);
            }
        }else{
            setFailedText(text.message);
            setTimeout(() => {
                setFailedText("");
            },3000);
        }
       }catch(error){
        console.log(error);
       }

    }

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
                    setFailedMessage(data.message);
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
        {failedMessage && (
        <button onClick={() => navigate("/dashboard/all-employees")}> Return to Employee list </button>
        )}
        </div>   


       {loading ? <p className="dash-loading">Loading...</p> : employee ? (
          <div className="account">
          <form onSubmit={changeData}>
        <h1><UserRound size={15}/>Employee Account</h1>
          <input type="text" placeholder="First Name" value={employee?.firstName} required minLength={2} maxLength={50}
          onChange={(e) => setEmployee({...employee,firstName : e.target.value})}/>
        
          <input type="text" placeholder="Last Name" value={employee?.lastName}  required minLength={2} maxLength={50}
           onChange={(e) => setEmployee({...employee, lastName : e.target.value})}/>
          
           <input type="email" placeholder="email" value={employee?.email} required maxLength={254}
           onChange={(e) => setEmployee({...employee,email : e.target.value})}/>
        
          <input type="password" placeholder="password" value={employee?.password}  minLength={8} maxLength={72}
          onChange={(e) => setEmployee({...employee,password : e.target.value})}/>
         
          <img src = {employee?.picture ? `data:${employee.pictureContentType};base64,${employee?.picture}` : 
        "/no_image.png"} width={"200px"} height={"200px"}/>
         
<label className="file-upload">
    <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setFile(e.target.files?.[0] ?? null);
        }}
        ref={fileInputRef}
    />
    <span>Choose file</span>
    <p>{file ? file.name : "Nie wybrano pliku"}</p>
</label>
        {file && (
            <img src= {URL.createObjectURL(file)} alt="No Image Selected" />
        )}

        <button type="submit" >Update</button>
          </form>
          </div>
       ) : (
        <div className="dash-unable">
        <p>Unable to load this Page</p>
        <button onClick={() => window.location.reload()}>Refresh Page</button>
        </div>
       )}
        </div>
    );
}

export default ChangeEmployeeData;