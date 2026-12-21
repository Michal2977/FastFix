import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../config";


function OrderDetails(){

    const [loading,setLoading] = useState(true);
    const [order,setOrder] = useState<any>(null);
    const [notFoundMessage,setNotFoundMessage] = useState("");
    const navigate  = useNavigate();
    const {id} = useParams();
    const [successMessage,setSuccessMessage] = useState("");
    const [failedMessage,setFailedMessage] = useState("");

    

    const getCsrfToken = () => {return document.cookie.split("; ").find(row => row.startsWith("XSRF-TOKEN="))?.split("=")[1]};

    const closeOrder = async(id : Number) => {
        try{
            const csrfToken  = getCsrfToken();
            const response = await fetch(`${API_URL}/api/close-order/${id}`,{
                credentials : "include",
                method : "PUT",
                headers : {"X-XSRF-TOKEN" : csrfToken ?? ""}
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
                navigate("/dashboard/completed-orders");
              },3000); 
            }else{
                setFailedMessage(text.message);
                setTimeout(() => {
                 setFailedMessage("");
                },3000);
            }
        }catch(error){
            console.log(error);
        }
    }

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
    },[navigate]);

      const openCv = (base64 : string) => {
        const binary = atob(base64);
        const bytes = new Uint8Array(binary.length);

        for(let i = 0; i < binary.length; i++){
            bytes[i] = binary.charCodeAt(i);
        }

        const blob = new Blob([bytes],{type : "application/pdf"});
        const url = URL.createObjectURL(blob);

        window.open(url,"_blank");
    };
    return (
        <div>
            {notFoundMessage && (
                <>
                 <h1>{notFoundMessage}</h1>
                <button onClick={() => navigate("/dashboard")}> Return to dashboard </button>
                </>
            )}
            {successMessage && (
                <h1>{successMessage}</h1>
            )};
            {failedMessage && (
            <h1>{failedMessage}</h1>
            )};
        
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
            {order.deviceStatus === "COMPLETED" && (
           <button type="submit" className="btn btn-danger" onClick={() => closeOrder(order.id)}>Close Order</button>
            )}
        
        
            {order?.invoiceDto?.map((invoice : any) => (
                <div key={invoice.id}>
                    <button onClick={() => openCv(invoice.invoicePdf)}>
    Open Invoice
</button>
                    
                    <p>ukocznone przez : {invoice?.completedByFirstName}</p>
                    <p>ukocznone przez : {invoice?.completedByLastName}</p>
                    <p >{invoice?.customerFirstName}</p>
                    <p >{invoice?.customerLastName}</p>
                    <h1>Net : {invoice?.summaryPriceNet}</h1>
                     <h1>Gross : {invoice?.summaryPriceGross}</h1>
                </div>
            ))}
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