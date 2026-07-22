import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import useLogin from "../hooks/useLogin";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { register, handleSubmit, reset } = useForm();
  const { login, isloading, error } = useLogin();
  const navigate = useNavigate();

  const hSubmit = async (data) => {
    const res = await login(data.Email, data.Password);
    if (res?.success) {
      reset();
      toast.success("Login Succesfully");
      navigate("/todo");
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
          disabled={isloading}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md"
        >
          {isloading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
