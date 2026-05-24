import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import axios from "axios";

const AuthContext = createContext(null);

const authAxios = axios.create({
  baseURL:
    process.env.REACT_APP_API_URL ||
    "http://localhost:8000/api",

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const AuthProvider = ({ children }) => {

  const [user, setUser] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  // CHECK LOCAL STORAGE
  useEffect(() => {

    const storedUser =
      localStorage.getItem("mdp_user");

    const storedToken =
      localStorage.getItem("mdp_token");

    if (
      storedUser &&
      storedUser !== "undefined" &&
      storedToken
    ) {

      setUser(
        JSON.parse(storedUser)
      );
    }

    setLoading(false);

  }, []);

  // LOGIN
  const login = async (
    username,
    password
  ) => {

    try {

      const response =
        await authAxios.post(
          "/login",
          {
            login: username,
            password,
          }
        );

      const {
        token,
        admin: userData,
      } = response.data;

      // SAVE TOKEN
      localStorage.setItem(
        "mdp_token",
        token
      );

      // SAVE USER
      localStorage.setItem(
        "mdp_user",
        JSON.stringify(userData)
      );

      // UPDATE STATE
      setUser(userData);

      return {
        success: true,
        role: userData.role,
      };

    } catch (error) {

      const message =
        error.response?.data?.error ||
        "Nom d'utilisateur ou mot de passe incorrect.";

      return {
        success: false,
        message,
      };
    }
  };

  // LOGOUT
  const logout = async () => {

    try {

      const token =
        localStorage.getItem(
          "mdp_token"
        );

      if (token) {

        await authAxios.post(
          "/logout",
          {},
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );
      }

    } catch (error) {

      console.log(error);

    } finally {

      setUser(null);

      localStorage.removeItem(
        "mdp_user"
      );

      localStorage.removeItem(
        "mdp_token"
      );
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () =>
  useContext(AuthContext);