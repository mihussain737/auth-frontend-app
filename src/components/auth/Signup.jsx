import React from 'react'
import {useForm} from 'react-hook-form'
import {useDispatch, useSelector} from 'react-redux'
import { registerUser } from '../../services/actions/authActions';
import { useNavigate } from 'react-router-dom';
import {toast} from 'react-hot-toast'

const Signup = () => {
    const {register,handleSubmit,formState:{errors}}=useForm();
    const {error,loading} =useSelector((state)=>state.auth)
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const onRegister= async(data)=>{
        const response=await dispatch(registerUser(data))
        if(response){
             toast("Register Success");
             navigate("/login")
        }else{
            toast.error(error)
        }
    }
  return (
    <div className='min-h-screen flex justify-center items-center bg-gray-100 px-4 py-10'>
        <div className='w-full max-w-md bg-white rounded-2xl shadow-xl p-8'>
            <div className='text-center mb-8'>
                <h2 className='text-gray-800 mt-2 text-2xl font-semibold'>Register New User</h2>
            </div>
             <form className='space-x-1.5' onSubmit={handleSubmit(onRegister)}>
            <div>
                <label className='block text-sm font-semibold text-gray-700 mb-1'>Username</label>
                <input type="text"  
                     placeholder='Enter Username'
                     {...register("username",{
                        required:"Username is required",
                        minLength:{
                            value:4,
                            message:"Username must be at least 4 Characters"
                        },
                     })}
                     className={`w-full px-4 py-2.5 rounded-lg outline-none transition border mx-1
                        ${errors.username?"border-red-500 focus:ring-red-300":"border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"}`}
                     />
                     {
                        errors.username && (
                            <p className='text-red-500 text-xs mt-1'>{errors.username.message}</p>
                        )
                     }

                     {/* Email */}
                     <label className='block text-sm font-semibold text-gray-700 mb-1'>Email</label>
                     <input type="email"  
                     placeholder='Enter Email'
                     {...register("email",{
                        required:"Username is required",
                        minLength:{
                            value:4,
                            message:"Username must be at least 4 Characters"
                        },
                     })}
                     className={`w-full px-4 py-2.5 rounded-lg outline-none transition border mx-1
                        ${errors.username?"border-red-500 focus:ring-red-300":"border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"}`}
                     />
                     {
                        errors.username && (
                            <p className='text-red-500 text-xs mt-1'>{errors.username.message}</p>
                        )
                     }

                     {/* Mobile */}
                     <label className='block text-sm font-semibold text-gray-700 mb-1'>Mobile</label>
                     <input type="text"  
                     placeholder='Enter Mobile No'
                     {...register("mobile",{
                        required:"Username is required",
                        minLength:{
                            value:4,
                            message:"Username must be at least 4 Characters"
                        },
                     })}
                     className={`w-full px-4 py-2.5 rounded-lg outline-none transition border mx-1
                        ${errors.username?"border-red-500 focus:ring-red-300":"border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"}`}
                     />
                     {
                        errors.username && (
                            <p className='text-red-500 text-xs mt-1'>{errors.username.message}</p>
                        )
                     }
                {/* Password */}

                <label className='block text-sm font-semibold text-gray-700 mb-1'>Password</label>
                     <input type="password"  
                     placeholder='Enter Your Password'
                     {...register("password",{
                        required:"Username is required",
                        minLength:{
                            value:4,
                            message:"Username must be at least 4 Characters"
                        },
                     })}
                     className={`w-full px-4 py-2.5 rounded-lg outline-none transition border mx-1
                        ${errors.username?"border-red-500 focus:ring-red-300":"border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"}`}
                     />
                     {
                        errors.username && (
                            <p className='text-red-500 text-xs mt-1'>{errors.username.message}</p>
                        )
                     }
            </div>
            <button type='submit' disabled={loading}
                className='w-full bg-blue-600 hover:bg-blue-700 mt-3 shadow-md text-white font-semibold rounded-lg py-3 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
            >{loading?"Registering..":"Register"}</button>
        </form>
        </div>
       
    </div>
  )
}

export default Signup