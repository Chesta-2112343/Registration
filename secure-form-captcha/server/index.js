require("dotenv").config();
// console.log("Mongo URI loaded:", process.env.MONGO_URI ? "YES" : "NO");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const multer = require("multer");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));         //Any request starting with /uploads → Express will look inside the uploads folder on the server



// mongoose.connect("mongodb://127.0.0.1:27017/secureform");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Atlas connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));



let captchaStore = {};                        //Javascript object used to store data temporarily

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });    //Here upload is a middleware which will run before the main route code



app.get("/math-captcha",(req, res) => {
    const a=Math.floor(Math.random()*10)+1;   //random() will generate a random number btw 0 and 9
    const b=Math.floor(Math.random()*10)+1;
    const id=Date.now();                     // gives current time in miliseconds
    captchaStore[id]=a+b;
    res.json({
        captchaId:id,                       //captchaId and question both are written/made by the user(like I write these here)
        question:`What is ${a} + ${b}?`
    });
});

app.post("/verify-captcha",(req, res) => {
    const{captchaId,answer} = req.body;           //const captchaId = req.body.captchaId;   const answer = req.body.answer;
    if (captchaStore[captchaId] == answer) {
        delete captchaStore[captchaId];            //It removes that key-value pair from the object.
        res.json({ success: true });
    } else {
        res.json({ success: false });
    }
});

app.post("/register", upload.single("photo"), async (req, res) => {
  try {
    const existingUser = await User.findOne({ email: req.body.email });
    if (existingUser) {
      return res.json({
        success: false,
        message: "An account already exists with this email"
      });
    }

    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    const user = new User({
      ...req.body,
      password: hashedPassword,
      profileImage: req.file ? req.file.path : null
    });

    await user.save();    //writes the new user document into MongoDB
    res.json({ success: true });

  } catch (err) {
    res.json({ success: false, error: err });
  }
});


app.get('/', (req, res) => {
    User.find({})
        .then(users => res.json(users))
        .catch(err => res.json(err))
})

app.get('/getUser/:id', (req, res) => {
    const id=req.params.id;
    User.findById({_id:id})
        .then(users => res.json(users))
        .catch(err => res.json(err))
})

app.put('/updateUser/:id',(req,res)=>{
    const id=req.params.id;
    User.findByIdAndUpdate({_id: id},{
        fname:req.body.fname,
        lname:req.body.lname,
        email:req.body.email,
        phone:req.body.phone,
        address:req.body.address,
        gender:req.body.gender},
    )
    .then(users => res.json(users))
    .catch(err => res.json(err))
})

app.delete('/deleteUser/:id',(req,res)=>{
    const id=req.params.id;
    User.findByIdAndDelete({_id:id})
    .then(res=>res.json(res))
    .catch(err=>res.json(err))
})













app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email }); // find user by email

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.json({ success: false, message: "Incorrect password" });
    }

    // login successful
    res.json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        fname: user.fname,
        lname: user.lname,
        email: user.email,
        profileImage: user.profileImage
      }
    });
  } catch (err) {
    res.json({ success: false, message: "Login failed", error: err });
  }
});









app.listen(3001, () => {
    console.log("Server running on port 3001");
});
