import React,{ useState } from 'react'
import Authcontext from '../context/Authcontext'
import { useReducer } from 'react'

function AuthProvider({children}) {

  function Users(state,action){
    switch(action.type){
      case "ADD_USER":
        const newUser = action.payload;
        return [...state,newUser];
    }
  }

    const initalstate = [{
         Name:"",
            Email:"",
            Password: ""
    }]

  const [regForm,dispatch] = useReducer(Users,initalstate);
  console.log(regForm);

  return (
    <Authcontext.Provider value={{regForm,dispatch}}>
      {children}
    </Authcontext.Provider>
    
  )
}

export default AuthProvider
