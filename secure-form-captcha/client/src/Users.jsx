import React, { useEffect, useState } from "react"; 
//useState--> hook to store data inside component , useEffect--->hook to run code automatomatically
import { Link ,useNavigate} from "react-router-dom";  //Used for page navigation
import axios from "axios"   //library to talk to backend

function Users(){
    const navigate = useNavigate();
    
    const[users,setUsers]=useState([])

     useEffect(()=>{                          //used to fetch data from backend
        const isRegistered = localStorage.getItem("isRegistered");
   
        if (!isRegistered) {
        navigate("/");  // redirect to registration page if not registered
        return;
    }
        axios.get('http://localhost:3001')
        .then(result=>setUsers(result.data))
        .catch(err=>console.log(err))
     },[])
    
     const handleDelete =(id) =>{
        axios.delete('http://localhost:3001/deleteUser/'+id)
        .then(res=>{console.log(res)
            window.location.reload()
        })
        .catch(errr=>console.log(errr))
     }
    return(
        <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
            <div className="w-70 bg-white rounded p-3">
                 <table className="table">
                    <thead>
                         <tr>
                            <th>FName</th>
                            <th>LName</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Address</th>
                            <th>Gender</th>
                            {/* <th>Password</th> */}
                        </tr>
                    </thead>
                    <tbody>
                        {
                            users.map((user) => (
                            <tr>
                                <td>{user.fname}</td>
                                <td>{user.lname}</td>
                                <td>{user.email}</td>
                                <td>{user.phone}</td>
                                <td>{user.address}</td>
                                <td>{user.gender}</td>
                                {/* <td>{user.password}</td> */}
                                <td>
                                    <Link to={`/update/${user._id}`} className="btn btn-success me-2">Update</Link>
                                    <button className="btn btn-danger" onClick={() => handleDelete(user._id)}>Delete</button>
                                </td>

                            </tr>
                            ))  
                        }
                    </tbody>
                 </table>
            </div>
        </div>
    )
}
export default Users;