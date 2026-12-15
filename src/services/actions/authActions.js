import { data } from "react-router-dom";
import { authApi } from "../api";

export const loginUser = (loginData) => async (dispatch) => {
  dispatch({ type: "LOGIN_REQUEST" });
  try {
    const loginResponse = await authApi.post("/login", loginData);
    dispatch({ type: "LOGIN_SUCCESS", payload: loginResponse.data });
    console.log(loginResponse);
    return {
      success: true,
      payload: loginResponse.data,
    };
  } catch (error) {
    dispatch({ type: "LOGIN_FAILURE", payload: error.response.data });
  }
};

export const logoutUser = (token) => async (dispatch) => {
  try {
    debugger;
    const logoutResponse = await authApi.post("/logout", token);
    // const logoutResponse = await authApi.post("/logout", null, {
    //   headers: {
    //     Authorization: `Bearer ${token}`,
    //   },
    // });
    dispatch({ type: "LOGOUT_SUCCESS", payload: logoutResponse });
    return {
      success: true,
    };
  } catch (error) {
    dispatch({ type: "LOGOUT_FAILURE", payload: error.response.data });
  }
};
