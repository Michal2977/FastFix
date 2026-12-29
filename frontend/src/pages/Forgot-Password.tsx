import type React from "react";
import { API_URL } from "../../config";
import { useState } from "react";
import { Turnstile, useTurnstile } from "react-turnstile";
import "../styles/Forgot-Password.css";
import { LockKeyhole } from "lucide-react";



function ForgotPassword(){

    const [failedMessage,setFailedMessage] = useState("");
    const [successMessage,setSuccessMessage] = useState("");
    const [email,setEmail] = useState("");
    const [turnstileToken,setTurnstileToken] = useState("");
    const turnstile = useTurnstile();

    const sendEmail = async(e : React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
       
        if(!turnstileToken){
            setFailedMessage("Complete the Turnstile verification.");
            setTimeout(() => {
                setFailedMessage("");
            },3000);
            return;
        }
        try{
            const csrfResponse = await fetch(`${API_URL}/api/auth/csrf`,{
                credentials : "include"
            });

            if(!csrfResponse.ok){
                setFailedMessage("An error occurred during resend email");
                setTimeout(() => {
                    setFailedMessage("");
                },3000);
                return;
            }

            const cookie = document.cookie.split("; ").find(row => row.startsWith("XSRF-TOKEN="));

            if(!cookie){
                setFailedMessage("An error occurred during resend email");
                setTimeout(() => {
                    setFailedMessage("");
                },3000);
                return;
            }

            const csrfToken = decodeURIComponent(cookie.substring("XSRF-TOKEN=".length));

            const response = await fetch(`${API_URL}/api/auth/forgot-password?email=${encodeURIComponent(email)}
            &turnstileToken=${encodeURIComponent(turnstileToken)}`,{
                credentials : "include",
                method : "POST",
                headers : {"X-XSRF-TOKEN" : csrfToken ?? ""}
            });

            const text = await response.json();
            if(response.ok){
              setSuccessMessage(text.message);
              setEmail("");
              setTurnstileToken("");
              setTimeout(() => {
                setSuccessMessage("");
              },3000);
            }else{
              setFailedMessage(text.message);
              setTurnstileToken("");
              setTimeout(() => {
                setFailedMessage("");
              },3000);
              turnstile.reset();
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
        <div className="forgot-container">
            <form onSubmit={sendEmail}>
        <div className="forgot-header">
            <LockKeyhole size={32} />
            <h1>Forgot Password?</h1>
            <p>Enter your email address to reset your password.</p>
        </div> 
             <input type="email" placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} required/>
         
             <button type="submit" >Send </button>
<div className="turnstile-wrapper">
    <Turnstile
        sitekey="0x4AAAAAADsdFGr1bVY65jeD"
        onSuccess={(token) => {
            setTurnstileToken(token);
            setFailedMessage("");
        }}
    />
</div>
            </form>
            </div>

        </div>
    )
}

export default ForgotPassword;
