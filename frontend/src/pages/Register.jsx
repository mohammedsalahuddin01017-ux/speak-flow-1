import React, { useState } from "react";

function Register() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {

    if(email && password){
      localStorage.setItem("user", email);
      alert("Registered Successfully");
      window.location.href = "/";
    }
    else{
      alert("Enter email and password");
    }

  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "40px" }}>

      <h2>Register</h2>

      <input
        type="email"
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: "100%", marginBottom: "10px", padding: "10px" }}
      />

      <input
        type="password"
        placeholder="Enter Password"
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", marginBottom: "10px", padding: "10px" }}
      />

      <button
        onClick={handleRegister}
        style={{ width: "100%", padding: "10px" }}
      >
        Register
      </button>

    </div>
  );
}

export default Register;