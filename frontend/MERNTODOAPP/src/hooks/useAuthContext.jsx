import { useContext,React } from "react"
import { AuthContext } from "../context/authContext"

const useAuthContext = () => {
 const context = useContext(AuthContext)

 if(!context){
    throw Error ("useAuthContext must be used inside an AuthContextProvider")
 }
 return context
}

export default useAuthContext