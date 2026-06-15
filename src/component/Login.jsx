import React from "react";
import { useRef } from "react";
import useAuth from "../hooks/Auth";
import "../Style/Login.css";

function Login() {
  const email = useRef(null);
  const password = useRef(null);

  const { regForm,dispatch } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.current.value) {
      alert("Please! Enter Email ID");
      return;
    }

    if (!password.current.value) {
      alert("Please! Enter Password");
      return;
    }

    const loginUser = {
        Email: email.current.value,
        Password: password.current.value,
      }

     const existingUserEmail = regForm.find((user) => user.Email == loginUser.Email);
        if(!existingUserEmail){
          alert("User not registered! Please register yourself.");
          return;
        }

    const existingUserPass = regForm.find((user) => user.Password == loginUser.Password)
    if(!existingUserPass){
      alert("Registered User have entered wrong password!");
      password.current.value = "";
      return;
    }
    dispatch({
      type: "LOGIN",
      payload: loginUser,
    });

    email.current.value = "";
    password.current.value = "";
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login to Expense Tracker</h2>
        <p>Access your expense dashboard securely.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <span>Email</span>
            <input
              type="email"
              placeholder="Enter your email"
              ref={email}
            />
          </div>

          <div className="form-group">
            <span>Password</span>
            <input
              type="password"
              placeholder="Enter your password"
              ref={password}
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;