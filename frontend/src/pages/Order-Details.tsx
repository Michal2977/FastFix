import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../config";
import "../styles/Order-Details.css";
import { ClipboardList } from "lucide-react";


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

    <div className="information-failed">
        {notFoundMessage && (
            <h1>{notFoundMessage}</h1>
        )}
        </div>
        <div className="dash-unable">
        {notFoundMessage && (
        <button onClick={() => navigate("/dashboard")}> Return to dashboard </button>
        )}
        </div> 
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
        
         {loading ? <p className="dash-loading">Loading...</p> : order ? (
<>
    <div className="order-details">
    <h1><ClipboardList size={15}/>Order Details</h1>
        
        <section className="order-section">
            <h2>Order Information</h2>

            <p>Order ID: <span>{order.id}</span></p>
            <p>Created at: <span>{new Date(order.createAt).toLocaleString("pl-PL")}</span></p>
            <p>Status: <span>{order.deviceStatus}</span></p>

            {order.deviceStatus === "COMPLETED" && (
                <button
                    type="button"
                    className="close-order"
                    onClick={() => closeOrder(order.id)}
                >
                    Close Order
                </button>
            )}
        </section>

       
        <section className="order-section">
            <h2>Client Information</h2>

            <p>Customer: <span>{order?.customerDto?.customerFirstName} {order?.customerDto?.customerLastName}</span></p>
            <p>Phone: <span>{order.customerDto?.customerPhoneNumber}</span></p>
            <p>Email: <span>{order.customerDto?.customerEmail}</span></p>
            <p>Pickup person: <span>{order.customerDto?.customerPickupPerson}</span></p>
        </section>

        
        <section className="order-section">
            <h2>Invoices</h2>

            {order?.invoiceDto?.map((invoice: any) => (
                <div className="invoice-card" key={invoice.id}>

                    <button
                        type="button"
                        onClick={() => openCv(invoice.invoicePdf)}
                    >
                        Open Invoice
                    </button>

                    <p>Completed by: <span>{invoice?.completedByFirstName} {invoice?.completedByLastName}</span></p>

                    <p>Customer: <span>{invoice?.customerFirstName} {invoice?.customerLastName}</span></p>

                    <p>Net: <span>{invoice?.summaryPriceNet}</span></p>
                    <p>Gross: <span>{invoice?.summaryPriceGross}</span></p>

                </div>
            ))}
        </section>

      
        <section className="order-section">
            <h2>Devices</h2>

            {order.deviceDto.map((device: any) => (
                <div className="device-card" key={device.id}>

                    <h3>Device #{device.id}</h3>

                    <p>Type: <span>{device.deviceType}</span></p>
                    <p>Manufacturer: <span>{device.manufacturer}</span></p>
                    <p>Model: <span>{device.model}</span></p>
                    <p>Serial number: <span>{device.serialNumber}</span></p>
                    <p>Amount: <span>{device.amount}</span></p>
                    <p>Problem description: <span>{device.problemDescription}</span></p>
                    <p>Device condition: <span>{device.deviceCondition}</span></p>
                    <p>Accessories: <span>{device.accessories}</span></p>

                </div>
            ))}
        </section>

    </div>
</>
         ) : (
            <div className="dash-unable">
        <p>Unable to load this Page</p>
        <button onClick={() => window.location.reload()}>Refresh Page</button>
            </div>
         )}
        </div>
    )
}

export default OrderDetails;