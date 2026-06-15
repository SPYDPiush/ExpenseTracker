import React,{ useState } from 'react'
import Authcontext from '../context/Authcontext'
import { useReducer } from 'react'
import { useEffect } from 'react';

function AuthProvider({children}) {

  function Users(state,action){
    switch(action.type){
      case "ADD_USER":
        const newUser = action.payload;
        return [...state,newUser];

      case "LOGIN":
        const loginUser = action.payload;
       


    }

    
  }

  let initialState = [];

try {
  const storedUsers = localStorage.getItem("users");
  initialState = storedUsers ? JSON.parse(storedUsers) : [];
} catch (error) {
  console.log("Invalid localStorage data");
  localStorage.removeItem("users");
}
  const [regForm,dispatch] = useReducer(Users,initialState);

  useEffect(() => {
    localStorage.setItem('users',JSON.stringify(regForm));
    console.log(regForm);
  },[regForm])

  return (
    <Authcontext.Provider value={{regForm,dispatch}}>
      {children}
    </Authcontext.Provider>
    
  )
}

export default AuthProvider
