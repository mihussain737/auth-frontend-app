import { data } from "react-router-dom";
import { authApi } from "../api";

export const loginUser = (loginData) => async (dispatch) => {
  dispatch({ type: "LOGIN_REQUEST" });
  try {
    const loginResponse = await authApi.post("/login", loginData);
    console.log(loginResponse)
    dispatch({ type: "LOGIN_SUCCESS", payload: loginResponse.data });
    console.log(loginResponse);
    return {
      success: true,
      payload: loginResponse.data,
    };
  } catch (error) {
    dispatch({ type: "LOGIN_FAILURE", payload: error.response.data });
    return{
      success:false,
      payload:error.response.data
    }    
  }
};

export const logoutUser = (token) => async (dispatch) => {
  try {
    const logoutResponse = await authApi.post("/logout", token);
    // const logoutResponse = await authApi.post("/logout", null, {
    //   headers: {
    //     Authorization: `Bearer ${token}`,
    //   },
    // });
    dispatch({ type: "LOGOUT_SUCCESS", payload: logoutResponse.data });
    return {
      success: true,
    };
  } catch (error) {
    dispatch({ type: "LOGOUT_FAILURE", payload: error.response.data });
  }
};

export const registerUser=(data)=>async(dispatch)=>{
  try {
    const response=await authApi.post("/register",data);
    dispatch({type:"SIGNUP_SUCCESS",payload:response.data});
    return{
      success:true
    }
  } catch (error) {
    dispatch({ type: "SIGNUP_FAILURE", payload: error.response.data });
  }
}