import React from "react";
import { useForm } from "react-hook-form";
import { loginUser } from "../../services/actions/authActions";
import { authApi } from "../../services/api";
import {useDispatch, useSelector} from 'react-redux'
import { useNavigate } from "react-router-dom";
import toast from 'react-hot-toast';

const Login = () => {
  const dispatch = useDispatch();
  const {error,loading}=useSelector((state)=>state.auth);
  const navigate=useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const loginClick=async(data)=>{
    const response=await dispatch(loginUser(data));
    if(response.success){
      toast("Login Success")
      const user=response.payload;
      localStorage.setItem("token",user.jwtToken)
      localStorage.setItem("username",user.username)
      localStorage.setItem("email",user.email)
      localStorage.setItem("role",user.role)
        navigate("/dashboard")
    }else{
      // toast(error)
      toast.error(response.payload?.message || "Login failed");
    }
  }
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-600">Auth App</h1>
          <h2 className="text-2xl font-semibold text-gray-800 mt-2">
            Login Account
          </h2>
        </div>
        <div>
        </div>
        <form className="space-x-1.5" onSubmit={handleSubmit(loginClick)}>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Username
            </label>
            <input
              type="text"
              placeholder="Enter Username"
              {...register("username", {
                required: "Username is required",
                minLength: {
                  value: 4,
                  message: "Username must be at least 4 characters",
                },
                maxLength: {
                  value: 20,
                  message: "Username cannot exceed 20 characters",
                },
              })}
              className={`w-full px-4 py-2.5 rounded-lg border outline-none transition ${errors.username ? "border-red-500 focus:ring-red-300 focus:ring-red-200" : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"}`}
            />
            {errors.username && (
              <p className="text-red-500 text-xs mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter Password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: "4",
                  message: "Password must be at least 4 characters",
                },
              })}
              className={`w-full px-4 py-2.5 rounded-lg border outline-none transition ${errors.username ? "border-r-red-500 focus:ring-red-300" : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"}`}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>
          {/* <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 shadow-md text-white font-semibold py-3 rounded-lg transition duration-200"
          >
            Login
          </button> */}
            <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700
                            disabled:opacity-50 disabled:cursor-not-allowed
                            shadow-md text-white font-semibold py-3
                            rounded-lg transition duration-200 mt-2"
                >
                  {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
