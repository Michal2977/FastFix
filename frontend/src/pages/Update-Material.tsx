import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../config";
import "../styles/Material-Update.css";
import { Package } from "lucide-react";



function UpdateMaterial(){

    const [material,setMaterial] = useState<any>(null);
    const {id} = useParams();
    const [successMessage,setSuccessMessage] = useState("");
    const [failedMessage,setFailedMessage] = useState("");
    const [failText,setFailText] = useState("");
    const navigate = useNavigate();
    const [loading,setLoading] = useState(true);
    const [file,setFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const getCsrfToken = () => { return document.cookie.split("; ").find(row => row.startsWith("XSRF-TOKEN="))?.split("=")[1]};

    useEffect(() => {
    const getMaterial = async() => {
        try{
            const response = await fetch(`${API_URL}/api/find-material/${id}`,{
                credentials : "include"
            });

            if(response.status === 401){
                navigate("/login");
                return;
            }

            const data = await response.json();
            setMaterial(data);

            if(response.status === 404){
                setFailedMessage(data.message);
            }
        }catch(error){
            console.log(error);
        }finally{
            setLoading(false);
        }
    }
    getMaterial();
    },[navigate]);

    const updateMaterial = async(e : React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        try{
            const request = {...material}

            const formData = new FormData();

            formData.append("request",new Blob([
                JSON.stringify(request)
            ],{type : "application/json"}));

            if(file){
                formData.append("file",file);
            }
            const csrfToken = getCsrfToken();
            const response = await fetch(`${API_URL}/api/update-material/${id}`,{
                credentials : "include",
                method : "PUT",
                headers : {"X-XSRF-TOKEN" : csrfToken ?? ""},
                body : formData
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
                window.location.reload();
                },3000);
                if(fileInputRef.current){
                fileInputRef.current.value = "";
                setFile(null);
                }
            }else{
                setFailText(text.message);
                setTimeout(() => {
                    setFailText("");
                },3000);
             
            }
        }catch(error){
            console.log(error);
        }

    }



    return(
        <div>

        <div className="information-failed">
        {failText && (
            <h1>{failText}</h1>
        )}
        </div>

        <div className="dash-unable">
        {failedMessage && (
        <button onClick={() => navigate("/dashboard/all-employees")}> Return to Employee list </button>
        )}
        </div>  

         <div className="information-success">
        {successMessage && (
            <h1>{successMessage}</h1>
        )}
        </div>

         {loading ? <p className="dash-loading">Loading...</p> : material ? (
            <div key={material.id} className="update-material">
              
            <form onSubmit={updateMaterial}>
            <h1><Package size={15}/>Material Update</h1>  

            <input type="text" placeholder="material name" value={material?.name} required
             onChange={(e) => setMaterial({...material,name : e.target.value})}/>
             
            <input type="text" placeholder="description" value={material?.description}
            onChange={(e) => setMaterial({...material,description : e.target.value})}/>
           
            <input type="number" placeholder="amount of material" value={material?.amount} min={1} required
            onChange={(e) => setMaterial({...material,amount : e.target.value})}/>
        
            <input type="number" placeholder="pacage Size " value={material.packageSize} min={0.01} required step={"0.01"}
            onChange={(e) => setMaterial({...material,packageSize : e.target.value})}/>
           
            <select  value={material?.packageUnit} required
            onChange={(e) => setMaterial({...material,packageUnit : e.target.value})} >
            <option value="" disabled>Choose Unit</option>
            <option value="PIECE">PIECE</option>
            <option value="GRAM">GRAM</option>
            <option value="KILOGRAM">KILOGRAM</option>
            <option value="MILLILITER">MILLILITER</option>
            <option value="LITER">LITER</option>
            <option value="METER">METER</option>
            </select>
       
            <input type="text" placeholder="Matrial Price" value={material.price} min={0.01} step={"0.01"} required
            onChange={(e) => setMaterial({...material,price : e.target.value})}/>
          
            <select  value={material?.currency} required
            onChange={(e) => setMaterial({...material,currency : e.target.value})} >
            <option value="" disabled>Choose Currency</option>
            <option value="PLN">PLN</option>
            <option value="EUR">EUR</option>
            <option value="USD">USD</option>
            <option value="GBP">GBP</option>
            <option value="CHF">CHF</option>
            <option value="JPY">JPY</option>
            <option value="CNY">CNY</option>
            <option value="CAD">CAD</option>
            <option value="AUD">AUD</option>
            <option value="SEK">SEK</option>
            </select>
        
            <img src= {material.picture ? `data:${material.pictureContentType};base64,${material.picture}` : "/no_image.png"}
            alt="no Image"/>
        
<label className="file-upload">
    <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setFile(e.target.files?.[0] ?? null);
        }}
        ref={fileInputRef}
    />
    <span>Choose file</span>
    <p>{file ? file.name : "Nie wybrano pliku"}</p>
</label>
          
            {file && (
                <img src={URL.createObjectURL(file)} alt="no Image Selected" />
            )}
            <button type="submit" >Update Material</button>
            </form>
            </div>
         ) : (
            <div className="dash-unable">
        <p>Unable to load this Page</p>
        <button onClick={() => window.location.reload()}>Refresh Page</button>
            </div>
         )}
        </div>
    )
}

export default UpdateMaterial;