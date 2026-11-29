import { useEffect, useState } from "react";
import { API_URL } from "../../config";
import { useNavigate, useParams } from "react-router-dom";


function MaterialDetails(){

    const [failedMessage,setFailedMessage] = useState("");
    const [material,setMaterial] = useState<any>(null);
    const {id} = useParams();
    const navigate = useNavigate();
    const [loading,setLoading] = useState(true);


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

    return(
        <div>
            {failedMessage && (
                <>
                <h1>{failedMessage}</h1>
                <button onClick={() => navigate("/dashboard/all-materials")}> Return to materials list </button>
                </>
         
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
               <h1>added by {material?.userDto?.firstName}</h1>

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