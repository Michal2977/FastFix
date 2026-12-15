import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../config";


function OrderDetails(){

    const [loading,setLoading] = useState(true);
    const [order,setOrder] = useState<any>(null);
    const [notFoundMessage,setNotFoundMessage] = useState("");
    const navigate  = useNavigate();
    const {id} = useParams();

    


    useEffect(() => {
     const getOrder = async() => {
        try{
            const response = await fetch(`${API_URL}/api/order/${id}`,{
                credentials : "include"
            });

            if(response.status === 401){
                navigate("/login");
                return;
            }

            const data = await response.json();
            setOrder(data);

           if(response.status === 404){
            setNotFoundMessage(data.message);
           }
        }catch(error){
            console.log(error);
        }finally{
            setLoading(false);
        }
     }
     getOrder();
    },[navigate])

    
    return (
        <div>
            {notFoundMessage && (
                <>
                 <h1>{notFoundMessage}</h1>
                <button onClick={() => navigate("/dashboard")}> Return to dashboard </button>
                </>
            )}
        
         {loading ? <p>Loading...</p> : order ? (
            <>
            <label>Order</label>
            <p>Order ID: {order.id}</p>
            <p>Created at: {new Date(order.createAt).toLocaleString("pl-PL")}</p>
            <p>Status: {order.deviceStatus}</p>

            <label>Client</label>
            <h1>Customer: {order?.customerDto?.customerFirstName} {order?.customerDto?.customerLastName}</h1>
            <h1>Phone: {order.customerDto?.customerPhoneNumber}</h1>
            <h1>Email: {order.customerDto?.customerEmail}</h1>
            <h1>Pickup person: {order.customerDto?.customerPickupPerson}</h1>
            <h1>Net: {order?.summaryPriceNet}</h1>
             <h1>Gross: {order?.summaryPriceGross}</h1>
            <label>Devices:</label>
            {order.deviceDto.map((device : any) => (
              <div key={device.id}>
                    <h1>Device ID: {device.id}</h1>
                    <h1>Type: {device.deviceType}</h1>
                    <h1>Manufacturer: {device.manufacturer}</h1>
                    <h1>Model: {device.model}</h1>
                    <h1>Serial number: {device.serialNumber}</h1>
                    <h1>Amount: {device.amount}</h1>
                    <h1>Problem description: {device.problemDescription}</h1>
                    <h1>Device condition: {device.deviceCondition}</h1>
                    <h1>Accessories: {device.accessories}</h1>

                 
                  
              </div>
            ))}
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

export default OrderDetails;