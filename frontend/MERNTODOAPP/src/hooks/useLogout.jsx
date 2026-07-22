import React from "react";
import { useState } from "react";
import axios from "axios";
import useAuthContext from "./useAuthContext";
const useLogout = () => {
  const [error, setError] = useState(null);
  const [isLoading, setIsLoding] = useState(false);
  const { dispatch } = useAuthContext();
  const Api_url = "http://localhost:3000/api/v1/auth";

  const logout = async () => {
    setIsLoding(true);
    setError(null);
    try {
      await axios.post(`${Api_url}/logout`, {}, { withCredentials: true });
      dispatch({ type: "LOGOUT" });
      setIsLoding(false);
      return { success: true };
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setIsLoding(false);
      return { success: false };
    }
  };
  return { logout, isLoading };
};

export default useLogout;
