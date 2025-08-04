import { UserActionTypes } from "./user.types";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

export const registerUser = (user) => (dispatch) => {
  axios
    .post(`${API_URL}/api/v1/user/register`, user)
    .then((res) => {
      console.log("Registration successful:", res.data);
      alert("Registration successful! Please sign in.");
    })
    .catch((err) => {
      console.log("Registration error:", err.response?.data || err.message);
      alert(err.response?.data || "Registration failed. Please try again.");
    });
};

export const loginUser = (user, history) => (dispatch) => {
  axios
    .post(`${API_URL}/api/v1/user/login`, user)
    .then((res) => {
      const { token, user } = res.data;
      localStorage.setItem("jwtToken", token);
      dispatch(setCurrentUser(user));
      history.push("/shop");
    })
    .catch((err) => {
      console.log("Login error:", err.response?.data || err.message);
      alert(err.response?.data || "Login failed. Please check your credentials.");
    });
};

export const setCurrentUser = (user) => ({
  type: UserActionTypes.SET_CURRENT_USER,
  payload: user,
});

export const logoutUser = () => (dispatch) => {
  localStorage.removeItem("jwtToken");
  dispatch(setCurrentUser(null));
};
