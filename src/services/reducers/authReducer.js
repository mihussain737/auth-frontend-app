const initialState = {
  user: null,
  error: null,
  loading: false,
};

export const AuthReducer = (state = initialState, action) => {
  switch (action.type) {
    case "LOGIN_REQUEST":
      return {
        ...state,
        loading: true,
        error: null,
      };
    case "LOGIN_SUCCESS":
      return {
        ...state,
        loading: false,
        error: null,
        user: action.payload,
      };
    case "LOGIN_FAILURE":
      return {
        ...state,
        loading: false,
        error: action.payload.message,
        user: null,
      };
    case "LOGOUT_SUCCESS":
      return {
        ...state,
        loading: false,
        error: null,
        user: null,
      };
    case "LOGOUT_FAILURE":
      return {
        ...state,
        loading: false,
        error: null,
        user: null,
      };
    case "SIGNUP_REQUEST":
      return {
        ...state,
        loading: true,
        error: null,
        user: null,
      };
    case "SIGNUP_SUCCESS":
      return {
        ...state,
        loading: false,
        error: null,
        user: action.payload,
      };
    case "SIGNUP_FAILURE":
      return {
        ...state,
        loading: false,
        error: action.payload.message,
        user: null,
      };
    default:
      return state;
  }
};
