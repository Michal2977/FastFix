import React, { useRef, useState } from "react";
import { API_URL } from "../../config";
import { useNavigate } from "react-router-dom";
import "../styles/Create-employee..css";
import { UserPlus } from "lucide-react";


function CreateEmplyee(){

    const [newEmployee,setNewEmployee] = useState<any>({firstName : "",lastName : "",email : "",password : "",role : ""});
    const [successMessage,setSuccessMessage] = useState("");
    const [failedMessage,setFialedMessage] = useState("");
    const navigate = useNavigate();
    const [file,setFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);



     const getCsrfToken = () => {
        return document.cookie.split("; ").find(row => row.startsWith("XSRF-TOKEN"))?.split("=")[1];
     }


    const createEmployee = async(e : React.SyntheticEvent<HTMLFormElement>) => {
     e.preventDefault();
     try{

        const request = {
            ...newEmployee,
            firstName : newEmployee.firstName,
            lastName : newEmployee.lastName,
            email : newEmployee.email,
            password : newEmployee.password,
            role : [newEmployee.role],
        };

        const formData = new FormData();

        formData.append("request", new Blob([
            JSON.stringify(request)
        ],{type : "application/json"}));

        if(file){
            formData.append("file",file);
        }
        const csrfToken = getCsrfToken();
        const response = await fetch(`${API_URL}/api/auth/create-employee`,{
            method : "POST",
            credentials : "include",
            headers : {
                "X-XSRF-TOKEN" : csrfToken ?? ""
            },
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
                setNewEmployee({
                firstName : "",
                lastName : "",
                email : "",
                password : "",
                role : []

                })
                setSuccessMessage("");
            },3000);
            if(fileInputRef.current){
              fileInputRef.current.value = "";
            }
            setFile(null);
        }else{
            setFialedMessage(text.message);
            setTimeout(() => {
                setFialedMessage("");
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
        {failedMessage && (
            <h1>{failedMessage}</h1>
        )}
        </div>
          <div className="create-empl">
          <form onSubmit={createEmployee}>
           <h1><UserPlus size={15}/>Add new employee</h1> 

          <input type="text" placeholder="first name" value={newEmployee.firstName} required minLength={2} maxLength={50}
          onChange={(e) => setNewEmployee({...newEmployee,firstName : e.target.value})}/>
     
          <input type="text" placeholder="last name" value={newEmployee.lastName} required  minLength={2} maxLength={50}
           onChange={(e) => setNewEmployee({...newEmployee,lastName : e.target.value})}/>
         
          <input type="email" placeholder="email" value={newEmployee.email} required maxLength={254}
          onChange={(e) => setNewEmployee({...newEmployee,email : e.target.value})}/>

          <input type="password" placeholder="password" value={newEmployee.password} required minLength={8} maxLength={72}
          onChange={(e) => setNewEmployee({...newEmployee,password : e.target.value})}/>
            <select  value={newEmployee.role} 
            onChange={(e) => setNewEmployee({...newEmployee,role : e.target.value})} required>
                <option value="" disabled>Select Role</option>
                <option value="ADMIN">ADMIN</option>
                <option value="MANAGER">MANAGER</option>
                <option value="TECHNICIAN">TECHNICIAN</option>
                <option value="RECEPTIONIST">RECEPTIONIST</option>
            </select>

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
            <img src={URL.createObjectURL(file)} alt="no Image" />
           )}
       
          <button type="submit">Create</button>
          </form>
          </div>
        </div>
    );
}
export default CreateEmplyee;

