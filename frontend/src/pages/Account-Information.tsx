import React, { useEffect, useRef, useState } from "react";
import { API_URL } from "../../config";
import { useNavigate } from "react-router-dom";
import "../styles/Account-Information.css";
import { UserRound } from "lucide-react";



function AccountInfomation(){

   const [user,setUser] = useState<any>(null);
   const navigate = useNavigate();
   const [loading,setLoading] = useState(true);
   const [newPassword,setNewPassowrd] = useState("");
   const [coorectMessage,setCorrectMessage] = useState("");
   const [inCorrectMessage,setInCorrectMessage] = useState("");
   const [file,setFile] = useState<File | null>(null);
   const fileInputRef = useRef<HTMLInputElement>(null);
   
    const getCsrfToken = () => {
    return document.cookie.split("; ").find(row => row.startsWith("XSRF-TOKEN="))?.split("=")[1];
   }
   useEffect(() => {
    const getUser = async() => {
        try{
            const response = await fetch(`${API_URL}/api/auth/account-information`,{
                credentials : "include"
            });

            if(response.status === 401){
             navigate("/login");
             return;
            }

            const data = await response.json();
            setUser(data);
        }catch(error){
            console.log(error);
        }finally{
           setLoading(false);
        }
    }
    getUser();
   },[navigate])
  
   const updateUserAccountData = async(e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    try{
    
        const request = {
            ...user,
            password : newPassword.trim() || null
        };

        const formData = new FormData();

        formData.append("request",new Blob([
            JSON.stringify(request)
        ],{type : "application/json"}));

        if(file){
            formData.append("file",file);
        }
        const csrfToken = getCsrfToken();
        const response = await fetch(`${API_URL}/api/auth/account-information/update`,{
            method : "PUT",
            credentials : "include",
            headers : {"X-XSRF-TOKEN" : csrfToken ?? ""
            },
            body  : formData
        });

        if(response.status === 401){
          navigate("/login");
          return;
        }

           const data = await response.json();
        
        if(response.ok){
         setCorrectMessage(data.message);
         setTimeout(() => {
            setCorrectMessage("");
            window.location.reload();
         },3000);
         if(fileInputRef.current){
            fileInputRef.current.value = "";
            setFile(null);
         }
        }else{
            setInCorrectMessage(data.message);
            setTimeout(() => {
                setInCorrectMessage("");
            },3000);
        }
     
    }catch(error){
        console.log(error);
    }
   }
   return(
    
        <div>
        <div className="information-success">
        {coorectMessage && (
            <h1>{coorectMessage}</h1>
        )}
          </div>
          <div className="information-failed">
        {inCorrectMessage && (
            <h1>{inCorrectMessage}</h1>
        )}
        </div>

            {loading ? <p className="dash-loading">Loading........</p> : user ? (
            <div className="account">
            <form onSubmit={updateUserAccountData} autoComplete="off">
                <h1><UserRound size={15}/>My Account</h1>
                <input type="text" placeholder="firstName" value={user?.firstName}
                onChange={(e) => setUser({...user,firstName : e.target.value})}/>
                
                <input type="text" placeholder="lastName" value={user?.lastName}
                onChange={(e) => setUser({...user,lastName : e.target.value})}/>
               
                <input type="email" placeholder="email"  autoComplete="off" value={user?.email}
                onChange={(e) => setUser({...user,email : e.target.value})}/>
                
                <input type="password"  placeholder="password"  autoComplete="new-password" value={newPassword}
                 onChange={(e) => setNewPassowrd(e.target.value)}/>
                 
                 <img src= {user.picture ? `data:${user.pictureContentType};base64,${user.picture}` : "/no_image.png"}
                  alt="no Image"/>
               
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
                <button type="submit" className="btn btn-success" >Update</button>
        </form>
        </div> 
    ) : (
        <div className="dash-unable">
        <p>Unable to load account information.</p>
        <button onClick={() => window.location.reload()}>Refresh Page</button>
        </div>
    )}
    </div>
   );

}
 


export default AccountInfomation;