import axios from "axios";
import { useEffect, useState } from "react";

function MathCaptcha({ onVerify ,canVerify}) {

    const [verified, setVerified] = useState(false);
    const[question,setQuestion]=useState("");
    const[captchaId,setCaptchaId]=useState("");
    const[answer,setAnswer]=useState("");

    useEffect(() => {
        loadCaptcha();
    }, []);

    const loadCaptcha = async () => {
        const res = await axios.get("http://localhost:3001/math-captcha");
        setQuestion(res.data.question);
        setCaptchaId(res.data.captchaId);
    };

    const verify=async () => {
        if (verified) return; 
        
         if (!canVerify) {
             alert("Please fill all mandatory fields before verifying CAPTCHA");
                return;
           }
        const res=await axios.post("http://localhost:3001/verify-captcha", {captchaId,answer});
        if (res.data.success) {
            setVerified(true); 
            onVerify(true);
             alert("Correct CAPTCHA");
        } else {
            alert("Wrong CAPTCHA");
            loadCaptcha();
        }
    };

    return (
        <div>
            <p>{question}</p>
            <input type="number" onChange={e => setAnswer(e.target.value)} />
            <button type="button" onClick={verify} disabled={verified  || !canVerify}> {verified ? "CAPTCHA Verified" : "Verify CAPTCHA"}</button>
        </div>
    );
}

export default MathCaptcha;
