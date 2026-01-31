const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    fname: { 
        type: String, 
        required: [true, "First name is required"], 
        minlength: [2, "First name must be at least 2 characters"]
    },
    lname: { 
        type: String, 
        required: [true, "Last name is required"], 
        minlength: [2, "Last name must be at least 2 characters"]
    },
    email: { 
        type: String, 
        required: [true, "Email is required"], 
        unique: true,
        match: [ /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Enter a valid email" ]
    },
    phone: { 
        type: String, 
        required: [true, "Phone is required"], 
        match: [/^[0-9]{10}$/, "Phone must be 10 digits"]
    },
    address: { 
        type: String, 
        required: [true, "Address is required"], 
        minlength: [5, "Address must be at least 5 characters"]
    },
    gender: { 
        type: String, 
        required: [true, "Gender is required"], 
        enum: ["Male", "Female", "Other"]
    },
    password: { 
        type: String, 
        required: [true, "Password is required"], 
        minlength: [6, "Password must be at least 6 characters"]

    },
    profileImage: String
}, { timestamps: true });

module.exports = mongoose.model("User", UserSchema);
