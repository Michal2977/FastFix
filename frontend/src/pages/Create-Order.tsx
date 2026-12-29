import React, { useState } from "react";
import { API_URL } from "../../config";
import { useNavigate } from "react-router-dom";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import "../styles/Create-Order.css";
import { Laptop, User } from "lucide-react";


function CreateOrder () {

        const inicialOrder = () => ({
           customerFirstName : "", customerLastName: "" , customerPhoneNumber :  ""
            , customerEmail : "", customerPickupPerson : "", 
            devices : [{
                deviceType : "", model : "" ,serialNumber: "", amount: 1, manufacturer : "", problemDescription : "",
                deviceCondition : "" , accessories : ""
            }]
        })

        const [createOrder,setCreateOrder] = useState<any>(inicialOrder());
        const [successMessage,setSuccessMessage] = useState("");
        const [failedMessage,setFailedMessage] = useState("");
        const navigate = useNavigate();
        

     const addDevice = () => {
        setCreateOrder({...createOrder,devices : [...createOrder.devices,{
            problemDescription: "",
            deviceCondition: "",
            deviceType : "",
            model : "",
            serialNumber : "",
            amount : 1,
            manufacturer : ""
        }]});
     };
     const removeDevice = (index : number) => {
        setCreateOrder((prev :typeof createOrder)  => ({
            ...prev,devices : prev.devices.filter((_ : any, i : number) => i !== index)
        }));
     };

      const getCsrfToken = () => {
        return document.cookie.split("; ").find(row => row.startsWith("XSRF-TOKEN="))?.split("=")[1];
      }

        const createOrderRequest = async(e : React.SyntheticEvent<HTMLFormElement>) => {
            e.preventDefault();
            try{

                const csrfToken = getCsrfToken();
                const response = await fetch(`${API_URL}/api/create-order`,{
                    method : "POST",
                    credentials : "include",
                    headers : {"Content-Type" : "application/json",
                        "X-XSRF-TOKEN" : csrfToken ?? "" },
                    body : JSON.stringify(createOrder)
                });

                if(response.status === 401){
                navigate("/login");
                return;
                }
                if(response.status === 403){
                    setFailedMessage("you have no access  for this operation");

                }
                console.log("ORDER:", JSON.stringify(createOrder, null, 2));
                const text = await response.json();

                if(response.ok){
                    setSuccessMessage(text.message);
                    setCreateOrder(inicialOrder());
                    
                    setTimeout(() => {
                        setSuccessMessage("");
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

    return(
        <div>
         
            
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
                <div className="create-order-container">
                <form onSubmit={createOrderRequest}>
                <h1><User size={15}/>Customer Information</h1>
                <input type="text" placeholder="customer First Name" value={createOrder.customerFirstName} required
                minLength={2} maxLength={30}
                onChange={(e) => setCreateOrder({...createOrder,customerFirstName : e.target.value})}/>
               
                <input type="text" placeholder="customer Last Name" value={createOrder.customerLastName}
                 maxLength={30}
                onChange={(e) => setCreateOrder({...createOrder,customerLastName : e.target.value})}/>
               
                <PhoneInput defaultCountry="PL" value={createOrder.customerPhoneNumber}  placeholder="Enter Phone Number"
                 maxLength={20}
                onChange={(e) => setCreateOrder({...createOrder,customerPhoneNumber : e ?? ""})}/>
                
                <input type="email" placeholder="customer email" value={createOrder.customerEmail}
                 maxLength={100}
                onChange={(e) => setCreateOrder({...createOrder,customerEmail : e.target.value})}/>
                
                <input type="text" placeholder="customer  Pickup Person" value={createOrder.customerPickupPerson}
                 maxLength={30}
                onChange={(e) => setCreateOrder({...createOrder,customerPickupPerson : e.target.value})}/>
                
                <h1>< Laptop size={15}/>Device Information</h1>
                {createOrder.devices.map((device : any,index : number) => (
                    <div key={index}>
                        <h1><Laptop size={15}/>Device : {index + 1}</h1>

                <input type="text" placeholder="device Type" value={device.deviceType} required maxLength={50}
                onChange={(e) => {
                    const updateDevices = [...createOrder.devices];
                    updateDevices[index] = {...updateDevices[index],deviceType : e.target.value};
                    setCreateOrder({...createOrder,devices : updateDevices});
                }} />
               
                 <input type="text" placeholder="device model" value={device.model}  maxLength={50}
                onChange={(e) => {
                    const updateDevices = [...createOrder.devices];
                    updateDevices[index] = {...updateDevices[index],model : e.target.value};
                    setCreateOrder({...createOrder,devices : updateDevices});
                }} />
              
                <input type="text" placeholder="device serialNumber" value={device.serialNumber}  maxLength={50}
                onChange={(e) => {
                    const updateDevices = [...createOrder.devices];
                    updateDevices[index] = {...updateDevices[index],serialNumber : e.target.value};
                    setCreateOrder({...createOrder,devices : updateDevices});
                }} />
               
                <input type="text" placeholder="device manufacturer" value={device.manufacturer}  maxLength={50}
                onChange={(e) => {
                    const updateDevices = [...createOrder.devices];
                    updateDevices[index] = {...updateDevices[index],manufacturer : e.target.value};
                    setCreateOrder({...createOrder,devices : updateDevices});
                }} />
  
             
                <input type="number" placeholder="device amount" value={device.amount}  min={1}
                onChange={(e) => {
                    const updateDevices = [...createOrder.devices];
                    updateDevices[index] = {...updateDevices[index],amount : Number(e.target.value)};
                    setCreateOrder({...createOrder,devices : updateDevices});
                }} />
                
                <textarea placeholder="problem description" value={device.problemDescription} required 
                minLength={20} maxLength={1000}
                onChange={(e) => {
                    const updateDevices = [...createOrder.devices];
                    updateDevices[index] = {...updateDevices[index],problemDescription : e.target.value};
                    setCreateOrder({...createOrder,devices : updateDevices});
                }}/>
               
                <input type="text" placeholder="device condiction" value={device.deviceCondition} required
                minLength={10} maxLength={150}
                onChange={(e) => {
                    const updateDevices = [...createOrder.devices];
                    updateDevices[index] = {...updateDevices[index],deviceCondition : e.target.value};
                    setCreateOrder({...createOrder,devices : updateDevices});
                }} />
               
                <input type="text" placeholder="device accessories" value={device.accessories}  maxLength={200}
                onChange={(e) => {
                    const updateDevices = [...createOrder.devices];
                    updateDevices[index] = {...updateDevices[index],accessories : e.target.value};
                    setCreateOrder({...createOrder,devices : updateDevices});
                }} />
            </div>
                ))}
           
            <button className="btn btn-success" type="submit">Create Order</button>
            
            <button type="button" onClick={addDevice}> + Add another device</button>
                <button type="button"onClick={() => removeDevice(createOrder.devices.length - 1)}
              disabled={createOrder.devices.length === 1} >   - Remove last device </button>
          </form>
          </div>
          </div>
        
        
    );
}

export default CreateOrder;

