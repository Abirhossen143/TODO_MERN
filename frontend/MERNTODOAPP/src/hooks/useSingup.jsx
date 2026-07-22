import { useState } from "react";
import axios from "axios";
import useAuthContext from "./useAuthContext";
const useSingup = () => {
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { dispatch } = useAuthContext();
  const API_Auth = "http://localhost:3000/api/v1/auth";

  const signup = async (name, email, password) => {
    setIsLoading(true);
    setError(null);
    try {
      await axios.post(
        `${API_Auth}/register`,
        { name, email, password },
        { withCredentials: true },
      );

      // after register, fetch profile (server sets httpOnly cookie)
      const res = await axios.get(`${API_Auth}/me`, { withCredentials: true });
      const user = res.data.user;
      dispatch({ type: "Register", payload: user });

      setIsLoading(false);
      return { success: true };
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setIsLoading(false);
      return { success: false };
    }
  };

  return { signup, isLoading, error };
};

export default useSingup;
