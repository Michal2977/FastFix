import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../config";
import { Package, Truck, User } from "lucide-react";
import "../styles/Delivery-Details.css";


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
          {loading ? <p className="dash-loading">Loading...</p> : delivery ? (
            <>

            <div className="delivery-de">
            <h1><User size={15}/>Employee</h1>
            <img src= {delivery?.userDto?.picture ? 
            `data:${delivery?.userDto.pictureContentType};base64,${delivery?.userDto?.picture}`  
              : "/no_image.png"}  alt="No imag"/>
            <input placeholder="First Name" type="text" value={delivery?.userDto?.firstName} readOnly/>
            <input placeholder="Last Name" type="text" value={delivery?.userDto?.lastName} readOnly/>
            <input placeholder="email" type="email" value={delivery?.userDto?.email} readOnly/>
    

            <h1><Truck size={15}/>Delivery</h1>
            <input placeholder="Delivery no" type="text" value={  " delivery Number: " + delivery?.id } readOnly/>
            <input placeholder="delivery amount" type="text" value={" delivery amount: " +delivery?.amount} readOnly/>
            <input placeholder="Date" type="text" value={new Date(delivery?.deliveredAt).toLocaleString("pl-PL")} readOnly/>

            <h1><Package size={15}/>Materials</h1>
            <input placeholder="material name" type="text" value={delivery?.materials?.name} readOnly/>

            <input placeholder="materials amount" type="text" value={delivery?.materials?.amount} readOnly/>
            <input placeholder="materials unit" type="text" value={delivery?.materials?.materialUnit} readOnly/>
            <input placeholder="materials package size" type="text" value={delivery?.materials?.packageSize} readOnly/>
            <input placeholder="materials package unit" type="text" value={delivery?.materials?.packageUnit} readOnly/>

            <textarea placeholder="materials amount"  value={delivery?.materials?.description} readOnly/>

            <input placeholder="materials price" type="text" value={delivery?.materials?.price} readOnly/>
            <input placeholder="materials currency" type="text" value={delivery?.materials?.currency} readOnly/>

             <img src={delivery?.materials?.picture ? `data:${delivery?.materials?.pictureContentType}
             ,base64;${delivery?.materials?.picture}` : "/no_image.png"} alt="No Image"/>
            </div>
            </>
          ) : (
            <div className="dash-unable">
             <p>Unable to delivery information</p>
             <button onClick={() => window.location.reload()}>
          Refresh Page
        </button>
            </div>
          )}
        </div>
    )
}
export default DeliveryDetails;