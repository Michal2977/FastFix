import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../config";


function DeliveryDetails(){

    const [failedMessage,setFailedMessage] = useState("");
    const [delivery,setDelivery] = useState<any>([]);
    const [loading,setLoading] = useState(true);
    const navigate = useNavigate();
    const {id} = useParams();

    useEffect(() => {
     const getDelivery = async() => {
        try{
            const response = await fetch(`${API_URL}/api/delivery-details/${id}`,{
                credentials : "include"
            });
            if (response.status === 401){
                navigate("/login");
                return;
            }

            const data = await response.json();
            if(response.status === 404){
                setFailedMessage(data.message);
                setTimeout(()=> {
                    setFailedMessage("");
                },3000);
            }
            setDelivery(data);
        }catch(error){
            console.log(error);
        }finally{
            setLoading(false);
        }
     }
     getDelivery();
    },[navigate]);

    return(
        <div>
          {loading ? <p>Loading...</p> : delivery ? (
            <>
            <h1>{delivery?.id}</h1>
            </>
          ) : (
            <>
             <p>Unable to delivery information</p>
         <button onClick={() => window.location.reload()}>
          Refresh Page
        </button>
            </>
          )}
        </div>
    )
}
export default DeliveryDetails;