import { useContext } from "react";
import Authcontext from "../context/Authcontext"
export default function useAuth(){
    return useContext(Authcontext);
}