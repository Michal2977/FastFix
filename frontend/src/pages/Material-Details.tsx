import React, { useEffect, useState } from "react";
import { API_URL } from "../../config";
import { useNavigate, useParams } from "react-router-dom";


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
            {failedMessage && (
                <>
                <h1>{failedMessage}</h1>
                <button onClick={() => navigate("/dashboard/all-materials")}> Return to materials list </button>
                </>
         
            )}
            {successMessage && (
                <h1>{successMessage}</h1>
            )}
            {loading ? <p>Loading...</p> : material ? (
               <>
               <img src= {material.picture ? `data:${material.pictureContentType};base64,${material.picture}` : "/no_image.png"}
               width={"200px"} height={"200px"} alt="no Image"/>
           
              <h1>{material?.description}</h1>
                <h1>{material?.name}</h1>
                 <h1> ile ilosc : {material?.amount}{material?.materialUnit}</h1>
              <h1> ile paczka ma  {material?.packageSize} {material?.packageUnit}</h1>
                <h1>cena  {material?.price} {material?.currency}</h1>
               <h1>gramarra łączna {material?.amount * material?.packageSize} {material?.packageUnit}</h1>
               <h1>added by {material?.userEmail}</h1>
               {user && (admin || manager) && (
                <>
                {material?.deleted === false && (
                    <form onSubmit={softDeleteMaterial}>
                        <button type="submit" className="btn btn-danger">Delete Material</button>
                    </form>
                )}
                {material?.deleted === true && (
                    <form onSubmit={recoverSoftDeletedMaterial}>
                        <button type="submit" className="btn btn-success">Recover Material</button>
                    </form>
                )}
                </>
               )}

               </>
            ) : (
                <>
        <p>Unable to load this Page</p>
        <button onClick={() => window.location.reload()}>Refresh Page</button>
                </>
            )}
        </div>
    )

}

export default MaterialDetails;