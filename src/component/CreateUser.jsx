import React from "react";
import { useState } from "react";
import { useRef } from "react";
import useAuth from "../hooks/Auth";

import "../Style/CreateUser.css";

function CreateUser() {
  const Name = useRef(null);
  const Email = useRef(null);
  const Password = useRef(null);

  const { regForm, dispatch } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!Name.current.value){
        alert("Please!, Enter Name")
        return;
    }
    if(!Email.current.value){
        alert("Please!, Enter Email");
        return;
    }
    if(!Password.current.value){
        alert("Please!, Enter Password");
        return;
    }
    dispatch({
      type: "ADD_USER",
      payload: {
        Name: Name.current.value,
        Email: Email.current.value,
        Password: Password.current.value,
      },
    });

    ((Name.current.value = ""),
      (Email.current.value = ""),
      (Password.current.value = ""));
  };

  return (
    <div className="create-user-container">
      <div className="register-card">
        <h2>Create Your Expense Tracker Account</h2>
        <p>Register to manage your expenses efficiently.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <span>Name</span>
            <input type="text" ref={Name} placeholder="Enter your name" />
          </div>

          <div className="form-group">
            <span>Email</span>
            <input type="email" ref={Email} placeholder="Enter your email" />
          </div>

          <div className="form-group">
            <span>Password</span>
            <input
              type="password"
              ref={Password}
              placeholder="Enter your password"
            />
          </div>

          <button type="submit" className="signup-btn">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateUser;
