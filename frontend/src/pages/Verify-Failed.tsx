import { ShieldAlert } from "lucide-react";
import "../styles/Verify-Failed.css";


function VerifyFailed(){

    return (
        <div className="verify-failed-container">
            <div className="verify-failed-card">
                <ShieldAlert size={48} />

                <h1>Verification Failed</h1>

                <p>
                    Your verification link is invalid or has expired.
                    Please request a new verification email.
                </p>
            </div>
        </div>
    );
}

export default VerifyFailed;