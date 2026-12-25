import { use, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../../config";
import { Search } from "lucide-react";


function TerminatedEmploees(){


    const navigate = useNavigate();
    const [employees,setEmployees] = useState([]);
    const [loading,setLoading] = useState(true);
    const [page,setPage] = useState(0);
    const [pageSize ,setPageSize] = useState(10);
    const [totalPages,setTotalPages] = useState(0);
    const [totalElements,setTotalElements] = useState(0);
    const [search,setSearch] = useState("");
    const [user,setUser] = useState<any>(null);
    const [userLoaded,setUserLoaded] = useState(false);

    useEffect(() => {
     const getUser = async() => {
        try{
        const response = await fetch(`${API_URL}/api/auth/account-information`,{
            credentials : "include"
        });

           if(response.status === 404){
            navigate("/login");
            return;
           }
        const data = await response.json();
        setUser(data);
        
        }catch(error){
            console.log(error);
        }finally{
            setUserLoaded(true);
        }
     }
     getUser();
    },[navigate]);

    const admin = user?.roleDto?.some((role : {role : string}) => role.role === "ADMIN");
    const manager = user?.roleDto?.some((role : {role : string}) => role.role === "MANAGER");

     useEffect(() => {
        const getAllEmployees = async() => {
            if(!userLoaded){return;}
            if(!admin && !manager){
                navigate("/login");
                setLoading(false);
                return;
            };
            try{
                const response = await fetch(`${API_URL}/api/terminated-employees?page=${page}&size=${pageSize}&search=${search}`,{
                    credentials : "include"
                });

                if(response.status === 401){
                    navigate("/login");
                    return;
                }

                const data = await response.json();
                setEmployees(data.content)
                setTotalElements(data.page.totalElements);
                setTotalPages(data.page.totalPages);
            }catch(error){
                console.log(error);
            }finally{
                setLoading(false);
            }
        }
        getAllEmployees();
    },[userLoaded,navigate,page,pageSize,search]);


    return(
 <div>
        {loading ? <p>Loading...</p> : employees ? (
           <>
           <p>Found : {totalElements} employees</p>
               <label>Display:</label>
               <select className="form-select w-auto" value={pageSize}
               onChange={(e) => {setPageSize(Number(e.target.value));setPage(0)}}>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
               </select>

            <input className="form-control" type="search" placeholder="Search materials" value={search}
          onChange={(e) => setSearch(e.target.value)} />
          <button className="btn-solid btn-icon theme-secondary" type="submit">
            <Search size={16}/>
          </button>
     
           <table className="table">
  <thead>
    <tr>
     <th scope="col">picture</th>
      <th scope="col">number</th>
      <th scope="col">First Name</th>
      <th scope="col">Last Name</th>
      <th scope="col">Email</th>
      <th scope="col">Role</th>
      <th scope="col">Actions</th>
    </tr>
  </thead>
  <tbody>
    {employees?.map((employee : any) => (
     <tr key={employee?.id}>
      <td>
        <img src={employee.picture ? `data:${employee.pictureContentType};base64,${employee.picture}` : "/no_image.png"}
        width={"200px"} height={"200px"} alt="no Image"/>
      </td>
        <td>{employee?.id}</td>
      <td>{employee?.firstName}</td>
      <td>{employee?.lastName ?? ""}</td>
      <td>{employee?.email ?? ""}</td>
     <td>{employee?.roleDto?.map((role : any) => role.role)}</td>

    <td><Link to={`/dashboard/all-employees/get-employee/${employee?.id}`}>Details</Link>
    <br/>
    <Link to={`/dashboard/all-employees/update-employee/${employee?.id}`}>Change Data</Link>    
    </td>
    </tr>
    ))}
  

 
  </tbody>
</table>
<div className="d-flex justify-content-center align-items-center gap-3 mt-3">

    <button  className="btn btn-secondary"  disabled={page === 0} onClick={() => setPage(prev => prev - 1)}>
        Previous
    </button>
  
    {Array.from({length : totalPages},(_, index) => (
        <button key={index} className={`btn ${page === index ? "btn-primary" : "btn-outline-primary"}`}
        onClick={() => setPage(index)}>{index + 1}</button>
    ))}

    <button className="btn btn-secondary"  disabled={page + 1 >= totalPages}
        onClick={() => setPage(prev => prev + 1)}> Next</button>

</div>
           </>
        ) : (
            <>
                <p>Unable to employees information</p>
                <button onClick={() => window.location.reload()}>
                    Refresh Page
                </button>
            </>
        )}

    </div>
    )
}

export default TerminatedEmploees;