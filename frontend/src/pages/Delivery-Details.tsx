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
            <img src= {delivery?.userDto?.picture ? `data:${delivery?.userDto.pictureContentType}
            ,base64;${delivery?.userDto?.picture}`  : "/no_image.png"} width={"200px"} height={"200px"} alt="No img"/>
             <h1>{delivery?.userDto?.firstName}</h1>
             <h1>{delivery?.userDto?.lastName}</h1>
             <h1>{delivery?.userDto?.email}</h1>

             <p>numer materialu {delivery?.id}</p>
             <p> ilosc {delivery?.amount}</p>
             <p>data {new Date(delivery?.deliveredAt).toLocaleString("pl-PL")}</p>

             <br/>
             <span>{delivery?.materials?.name}</span>
             <br/>
            <span>current amount {delivery?.materials?.amount}</span>
            <br/>
            <span>{delivery?.materials?.materialUnit}</span>
            <br/>
            <span>{delivery?.materials?.packageSize}</span>
            <br/>
            <span>{delivery?.materials?.packageUnit}</span>
            <br/>
            <span>{delivery?.materials?.description}</span>
            <br/>
             <span>{delivery?.materials?.price}</span>
             <span>{delivery?.materials?.currency}</span>
             <br/>
             <img src={delivery?.materials?.picture ? `data:${delivery?.materials?.pictureContentType}
             ,base64;${delivery?.materials?.picture}` : "/no_image.png"} width={"200px"} height={"200px"} alt="No Image"/>

             <p></p>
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