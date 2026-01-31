import { useState } from "react";
import axios from "axios";
import MathCaptcha from "./MathCaptcha";
import {useNavigate,Link} from 'react-router-dom'

function Register(){ 

  const isFormComplete = () => {
  return (
    form.fname &&
    form.lname &&
    form.email &&
    form.phone &&
    form.address &&
    form.gender &&
    form.password
  );
};
   const navigate = useNavigate();
   const initialForm = {fname: "", lname: "" ,email: "",phone: "",address: "",gender: "",password: ""};
   
   const [form, setForm] = useState(initialForm);
   const [profileImage, setProfileImage] = useState(null);
   const[captchaOk,setCaptchaOk]=useState(false);
   const [captchaKey, setCaptchaKey] = useState(0);

   const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async(e) =>{
  e.preventDefault();

  if (!captchaOk) {
    alert("Please verify CAPTCHA");
    return;
  }

  const formData = new FormData();         //Object created by the browser
  Object.keys(form).forEach((key) => {      
    formData.append(key, form[key]);        //Used to append the text part
  });
  formData.append("photo", profileImage);    //Used to append the image section

  try {
    const res = await axios.post("http://localhost:3001/register",formData,
      {                                                     //Configration -->In which format data is going to the user
        headers: {
          "Content-Type": "multipart/form-data"
        }
      }
    );

    if (res.data.success === false) {
      alert(res.data.message);
      return;
    }

    alert("Registered successfully");
    setForm(initialForm);
    setProfileImage(null);
    setCaptchaOk(false);
    setCaptchaKey(prev => prev + 1);
    navigate("/login");

  } catch (err) {
    alert("Registration failed");
  }
};


  return (
    <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
      <div className="w-50 bg-white rounded p-3">

        <form onSubmit={submit}>
          <h2 className="text-center mb-4">Registration Form</h2>

          <div className="mb-2 row g-0">
            <label className="col-sm-2 col-form-label">First Name <span className="text-danger">*</span></label>
            <div className="col-sm-9">
              <input type="text" name="fname" className="form-control" value={form.fname} placeholder="Enter First Name" onChange={handleChange} required minLength={3} pattern="^[A-Za-z]+$" title="Only alphabets allowed(no numbers or special characters)"/>
            </div>
          </div>

        <div className="mb-2 row g-0"><label className="col-sm-2 col-form-label">Last Name <span className="text-danger">*</span></label>
            <div className="col-sm-9">
                <input type="text" name="lname" className="form-control" value={form.lname} placeholder="Enter Last Name" onChange={handleChange} required minLength={3} pattern="^[A-Za-z]+$" title="Only alphabets allowed(no numbers or special characters)"/>
            </div>
          </div>

          <div className="mb-2 row g-0">
            <label className="col-sm-2 col-form-label">Email <span className="text-danger">*</span></label>
            <div className="col-sm-9">
              <input
                type="email" name="email"className="form-control" value={form.email} placeholder="Enter Email" onChange={handleChange} required pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$" title="Enter valid email like abc@gmail.com"/>
            </div>
          </div>

          <div className="mb-2 row g-0">
            <label className="col-sm-2 col-form-label">Phone <span className="text-danger">*</span></label>
            <div className="col-sm-9">
              <input type="tel" name="phone" className="form-control" value={form.phone} placeholder="Enter 10-digit phone" onChange={handleChange} required   pattern="[6-9][0-9]{9}" title="Phone number must be 10 digits and should start with 6/7/8/9"/>
            </div>
          </div>

          <div className="mb-2 row g-0">
            <label className="col-sm-2 col-form-label">Address <span className="text-danger">*</span></label>
            <div className="col-sm-9">
              <input type="text" name="address" className="form-control" value={form.address} placeholder="Enter Address" onChange={handleChange} required minLength={5}/>
            </div>
          </div>

          <div className="mb-2 row g-0">
            <label className="col-sm-2 col-form-label">Gender <span className="text-danger">*</span></label>
            <div className="col-sm-9">
              <select name="gender" className="form-control" value={form.gender} onChange={handleChange} required>
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>

       <div className="mb-2 row g-0">
  <label className="col-sm-2 col-form-label">Password <span className="text-danger">*</span></label>
  <div className="col-sm-9">
    <input 
      type="password" 
      name="password" 
      className="form-control"  
      value={form.password}  
      placeholder="Min 8 chars, 1 uppercase, 1 digit, 1 special char" 
      onChange={handleChange} 
      required 
      pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$"
      title="Password must be at least 8 characters, include 1 uppercase, 1 lowercase, 1 number, and 1 special character (@$!%*?&)"
    />
  </div>
</div>

<div className="mb-2 row g-0">
  <label className="col-sm-2 col-form-label">Profile Image <span className="text-danger">*</span></label>
  <div className="col-sm-9">
    <input type="file" className="form-control" accept="image/*" onChange={(e) => setProfileImage(e.target.files[0])} required/>
  </div>
</div>

          <MathCaptcha key={captchaKey} onVerify={setCaptchaOk} canVerify={isFormComplete()}/>

         <button type="submit" className="btn btn-success mt-3 w-100">Register</button> 

{/* Login button with gap and red color */}
<Link 
  to='/login' 
  className="btn btn-danger mt-3 w-100"
  style={{ marginTop: "15px" }}
>
  Login
</Link>
        </form>
      </div>
    </div>
  );
}

export default Register;
