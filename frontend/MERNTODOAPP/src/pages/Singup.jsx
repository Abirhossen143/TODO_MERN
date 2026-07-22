import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import useSingup from "../hooks/useSingup";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
const Singup = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, reset } = useForm();
  const { signup, isLoading, error } = useSingup();
  const hSubmit = async (data) => {
    const res = await signup(data.Name, data.Email, data.Password);
    if (res?.success) {
      toast.success("Signed up successfully");
      reset();
    }
  };

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <form
        className="w-full max-w-xl bg-white shadow-xl rounded-2xl p-10 space-y-8"
        onSubmit={handleSubmit(hSubmit)}
      >
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Name
          </label>
          <input
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 focus:border-purple-600 peer"
            type="text"
            {...register("Name", { required: "Name is required" })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 focus:border-purple-600 peer"
            type="email"
            {...register("Email", { required: "Email is requried" })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 focus:border-purple-600 peer"
            type="password"
            {...register("Password", {
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters",
              },
            })}
          />
        </div>
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md"
          disabled={isLoading}
        >
          {isLoading ? navigate("/login") : "Signup"}
        </button>
        {error && toast.error}
      </form>
    </div>
  );
};

export default Singup;
