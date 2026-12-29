import React, { useEffect, useState } from "react";
import { API_URL } from "../../config";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/Material-Details.css";


function MaterialDetails(){

    const [failedMessage,setFailedMessage] = useState("");
    const [successMessage,setSuccessMessage] = useState("");
    const [material,setMaterial] = useState<any>(null);
    const {id} = useParams();
    const navigate = useNavigate();
    const [loading,setLoading] = useState(true);
    const [user,setUser] = useState<any>(null);
    const [loadingUser,setLoadingUser] = useState(true);


    useEffect(() => {
     const getMaterial = async() => {
        try{
            const response = await fetch(`${API_URL}/api/find-material/${id}`,{
                credentials : "include"
            });
            if(response.status === 401){
             navigate("/login");
             return;
          }

          const data = await response.json();
          setMaterial(data);
          if(response.status === 404){
            setFailedMessage(data.message);
          }
        }catch(error){
            console.log(error);
        }finally{
         setLoading(false);
        }
     }
     getMaterial();

    },[]);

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
        }finally{
        setLoadingUser(false);
        }
    }
      getUser();
    },[navigate]);


    const admin = user?.roleDto?.some((role : {role : string}) => role.role === "ADMIN");
    const manager = user?.roleDto?.some((role : {role : string}) => role.role === "MANAGER");

    const getCsftToken = () => {return document.cookie.split("; ").find(row => row.startsWith("XSRF-TOKEN="))?.split("=")[1]};

    const softDeleteMaterial = async(e : React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
      if(loadingUser){return;}
      if(!user || (!admin && !manager)){
        navigate("/login");
        return;
      }
      try{
        const csrfToken = getCsftToken();
        const response = await fetch(`${API_URL}/api/soft-delete/${material.id}`,{
            credentials : "include",
            method : "PUT",
            headers : {"X-XSRF-TOKEN" : csrfToken ?? ""}
        });
      
        const text = await response.json();
        if(response.ok){
         setSuccessMessage(text.message);
         setMaterial((prev : any) => prev ? {
            ...prev,deleted : true
         } : prev);
         setTimeout(() => {
          setSuccessMessage("");
         },3000);
        }
      }catch(error){
        console.log(error);
      }
    }

    const recoverSoftDeletedMaterial = async(e : React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(loadingUser){return};
        if(!user || (!admin && !manager)){
          navigate("/login");
          return;
        }
        try{
            const csrfToken = getCsftToken();
            const response = await fetch(`${API_URL}/api/recover-material/${material.id}`,{
                credentials : "include",
                method : "PUT",
                headers : {"X-XSRF-TOKEN" : csrfToken ?? ""}
            });

            const text = await response.json();
            if(response.ok){
                setSuccessMessage(text.message);
                setMaterial((prev : any) => prev ? {
                    ...prev,deleted : false
                } : prev);
                setTimeout(() => {
                    setSuccessMessage("");
                },3000);
            }
        }catch(error){
            console.log(error);
        }
    }


    return(
        <div>
        <div className="information-failed">
        {failedMessage && (
            <h1>{failedMessage}</h1>
        )}
        <div className="dash-unable">
        {failedMessage && (
        <button onClick={() => navigate("/dashboard/all-materials")}> Return to Employee list </button>
        )}
        </div> 
        </div>

         <div className="information-success">
        {successMessage && (
            <h1>{successMessage}</h1>
        )}
        </div>

            {loading ? <p className="dash-loading">Loading...</p> : material ? (
               <div className="material-details">
               <img src= {material.picture ? `data:${material.pictureContentType};base64,${material.picture}` : "/no_image.png"}
               alt="no Image"/>
        
              <h2>{material?.description}</h2>
                <p>{material?.name}</p>
               <p>Amount: {material?.amount} {material?.materialUnit}</p>
              <p> Pacage:  {material?.packageSize} {material?.packageUnit}</p>
                <p>Price: <span>{material?.price} {material?.currency}</span></p>
               <p>Total Weight: <span>{material?.amount * material?.packageSize} {material?.packageUnit}</span></p>
               <p>Added by {material?.userEmail}</p>
               {user && (admin || manager) && (
                <>
                {material?.deleted === false && (
                    <form onSubmit={softDeleteMaterial}>
                        <button type="submit" className="delete-material">Delete Material</button>
                    </form>
                )}
                {material?.deleted === true && (
                    <form onSubmit={recoverSoftDeletedMaterial}>
                        <button type="submit" className="recover-material">Recover Material</button>
                    </form>
                )}
                </>
               )}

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

export default MaterialDetails;