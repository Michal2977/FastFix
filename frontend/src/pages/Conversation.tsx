import React, { useEffect, useState } from "react";
import { API_URL } from "../../config";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/Conversation.css";
import { MessageSquare } from "lucide-react";


function Conversation(){

  const [conversation,setConversation] = useState<any>([]);
  const [message,setMessage] = useState<any>(null);
  const [recipient,setRecipeint] = useState<any>(null);
  const [sender,setSender]= useState<any>(null)
  const [loading,setLoading] = useState(true);
  const {id} = useParams();
  const navigate = useNavigate();
 
  useEffect(() => {
   const getSender = async() => {
    try{
    const response = await fetch(`${API_URL}/api/auth/account-information`,{
    credentials : "include"
   });

   if(response.status === 401){
    navigate("/login");
    return;
   }
   const data = await response.json();
   setSender(data);
    }catch(error){
        console.log(error);
    }
 
   }
    getSender();
  },[navigate]);

  useEffect(() => {
  const getRecipient = async() => {
    try{
        const response = await fetch(`${API_URL}/api/recipient/${id}`,{
            credentials : "include"
        });

        if(response.status === 401){
            navigate("/login");
            return;
        }
        const data = await response.json();
        setRecipeint(data);
    }catch(error){
        console.log(error);
    }
  }
  getRecipient();
  },[])
  useEffect(() => {
    const getConversation = async() => {
        try{
            const response = await fetch(`${API_URL}/api/conversation/${id}`,{
                credentials : "include",
            });

            if(response.status === 401){
                navigate("/login");
                return;
            }

            const data = await response.json();
            setConversation(data);
        }catch(error){
            console.log(error);
        }finally{
            setLoading(false);
        }
    }
    getConversation();
  },[navigate]);

  const getCsrfToken = () => {return document.cookie.split("; ").find(row => row.startsWith("XSRF-TOKEN="))?.split("=")[1]};
  const sendMessage = async(e:React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
     try{
        const csrfToken = getCsrfToken();
        const response = await fetch(`${API_URL}/api/send-message/${id}`,{
            credentials : "include",
            method : "POST",
            headers : {"Content-Type" : "application/json", "X-XSRF-TOKEN" : csrfToken ?? ""},
            body : JSON.stringify({message : message})
        });
        if(response.status === 401){
            navigate("/login");
            return;
        }
        if(response.ok){
         const data = await response.json();
        setConversation((prev: any) => [...prev, data]);
        setMessage(null);
        }
   
     }catch(error){
        console.log(error);
     }
  }
    return(
      <div>
        {loading ? <p className="dash-loading">Loading...</p> : conversation ? (
<div className="chat-container">
 <h1><MessageSquare size={15}/>Conversation</h1>
    <div className="chat-messages">
        {conversation.length === 0 ? (
            <h1 className="conv-empty">
                Start Conversation : {recipient?.firstName} {recipient?.lastName}
            </h1>
        ) : (
            <>
           
                {conversation?.map((communications: any) => (
                    <div
                        key={communications?.id}
                        className={communications?.sender?.id === sender?.id
                            ? "message message-sent"
                            : "message message-received"}
                    >
                        <span className="message-sender">
                            {communications?.sender?.firstName} {communications?.sender?.lastName}
                             <span>{new Date(communications?.createAt).toLocaleString("pl-PL")}</span>
                        </span>

                        <p>{communications?.message}</p>
                    </div>
                ))}
            </>
        )}
    </div>

    <form className="chat-form" onSubmit={sendMessage}>
        <input
            placeholder="Write a message..."
            type="text"
            minLength={1}
            maxLength={1000}
            required
            value={message ?? ""}
            onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit">Send</button>
    </form>

</div>
        ) : (
            <div className="dash-unable">
                <p>Unable to Load conversation information</p>
                <button onClick={() => window.location.reload()}>
                    Refresh Page
                </button>
            </div>
        )} 
      </div>
        
    )
}

export default Conversation;
