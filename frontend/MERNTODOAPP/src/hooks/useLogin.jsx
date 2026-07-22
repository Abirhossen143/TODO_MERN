import React, { useState } from "react";
import axios from "axios";
import useAuthContext from "./useAuthContext";
const useLogin = () => {
  const [error, setError] = useState(null);
  const [isloading, setIsLoding] = useState(false);
  const { dispatch } = useAuthContext();
  const Api_Auth = "http://localhost:3000/api/v1/auth";

  const login = async (email, password) => {
    try {
      setIsLoding(true);
      setError(null);
      await axios.post(
        `${Api_Auth}/login`,
        { email, password },
        { withCredentials: true },
      );
      const res = await axios.get(`${Api_Auth}/me`, {
        withCredentials: true,
      });
      const user = res.data.user;
      dispatch({ type: "LOGIN", payload: user });
      setIsLoding(false);
      return { success: true };
    } catch (err) {
      setError(err?.response?.message || err.message);
      setIsLoding(false);
      return { success: false };
    }
  };

  return { login, isloading, error };
};

export default useLogin;
