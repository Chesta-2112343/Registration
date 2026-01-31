import React,{useState,useEffect} from "react";
import {useParams,useNavigate} from "react-router-dom";
import axios from "axios";

function UpdateUser() {
    const {id} = useParams();
    const [fname, setFName] = useState();
    const [lname, setLName] = useState();
    const [email, setEmail] = useState();
    const [phone, setPhone] = useState();
    const [address, setAddress] = useState();
    const [gender, setGender] = useState();
    
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://localhost:3001/getUser/" + id)
            .then(result => {
                setFName(result.data.fname);
                setLName(result.data.lname);
                setEmail(result.data.email);
                setPhone(result.data.phone);
                setAddress(result.data.address);
                setGender(result.data.gender);
            })
            .catch(err => console.log(err));
    }, [id]);

    const Update = (e)=>{
        e.preventDefault();
       axios.put("http://localhost:3001/updateUser/" + id,{fname,lname,email,phone,address,gender})
            .then(result => {
                console.log(result);
                 alert("Updated successfully");
                navigate('/Users');
            })
            .catch(err => console.log(err));
    };

    return (
        <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
            <div className="w-50 bg-white rounded p-3">
                <form onSubmit={Update}>
                   <h2 className="text-center mb-4">Update User</h2>

           <div className="mb-2 row g-0">
              <label className="col-sm-2 col-form-label">First Name</label>
              <div className="col-sm-9">
                <input type="text" name="fname" className="form-control" value={fname} onChange={(e) => setFName(e.target.value)} placeholder="Enter First Name" minLength={3} pattern="^[A-Za-z]+$" title="Only alphabets allowed(no numbers or special characters)"/>
              </div>
          </div>
           <div className="mb-2 row g-0">
              <label className="col-sm-2 col-form-label">Last Name</label>
              <div className="col-sm-9">
                <input type="text" name="lname" className="form-control" value={lname} onChange={(e) => setLName(e.target.value)} placeholder="Enter Last Name" minLength={3} pattern="^[A-Za-z]+$" title="Only alphabets allowed(no numbers or special characters)"/>
              </div>
          </div>
           <div className="mb-2 row g-0">
              <label className="col-sm-2 col-form-label">Email</label>
              <div className="col-sm-9">
                <input type="email" name="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter Email" pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$" title="Enter valid email like abc@gmail.com" />
              </div>
          </div>
           <div className="mb-2 row g-0">
              <label className="col-sm-2 col-form-label">Phone</label>
              <div className="col-sm-9">
                <input type="tel" name="phone" className="form-control" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Enter 10-digit phone"   pattern="[6-9][0-9]{9}" title="Phone number must be 10 digits and should start with 6/7/8/9"/>
              </div>
          </div>
           <div className="mb-2 row g-0">
              <label className="col-sm-2 col-form-label">Address</label>
              <div className="col-sm-9">
                <input type="text" name="address" className="form-control" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Enter Address" minLength={5} />
              </div>
          </div>
           <div className="mb-2 row g-0">
              <label className="col-sm-2 col-form-label">Gender</label>
              <div className="col-sm-9">
                 <select name="gender" className="form-control" value={gender} onChange={(e) => setGender(e.target.value)} >
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
              </div>
          </div>

                    <button className="btn btn-success">Update</button>
                </form>
            </div>
        </div>
    );
}

export default UpdateUser;
