import React from "react";
import { Link, Outlet } from "react-router-dom";
import useLogout from "../hooks/useLogout";
import { useNavigate } from "react-router-dom";

import useSingup from "../hooks/useSingup";
import { toast } from "react-toastify";
const Headers = () => {
  const navigate = useNavigate();
  const { logout, isLoading } = useLogout();
  const { signup } = useSingup();
  const handleLogout = async () => {
    const res = await logout();
    if (isLoading === false) {
      toast("Please Login first");
    }
    if (res?.success) {
      navigate("/");
    }
  };
  return (
    <>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h7"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link onClick={handleLogout}>Logout</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="navbar-center">
          <a className="btn btn-ghost text-xl">TODO</a>
        </div>
        <div className="navbar-end">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md">
            <Link to={"/register"}>SingUp</Link>
          </button>
        </div>
      </div>
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default Headers;
