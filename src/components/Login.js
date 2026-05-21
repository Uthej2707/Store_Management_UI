import React, { useState } from "react";

import { loginUser } from "../services/api";

import { useAuth } from "../context/AuthContext";

import { toast } from "react-toastify";

function Login({ onLoginSuccess }) {

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  // ================= AUTH =================

  const { login } = useAuth();

  // ================= LOGIN =================

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response =
        await loginUser({

          username,
          password,
        });

      console.log(
        "LOGIN RESPONSE:",
        response.data
      );

      const token =
        response.data.token;

      const role =
        response.data.role;

      // SAVE TOKEN + ROLE
      login(token, role);

      // SAVE USERNAME
      localStorage.setItem(
        "username",
        username
      );

      // SUCCESS TOAST
      toast.success(
        "Login successful"
      );

      // OPTIONAL CALLBACK
      if (onLoginSuccess) {

        onLoginSuccess();
      }

    } catch (error) {

      console.error(
        "Login failed:",
        error
      );

      // ERROR TOAST
      toast.error(
        "Invalid username or password"
      );
    }
  };

  return (

    <div className="card">

      <h2>
        Login
      </h2>

      <form onSubmit={handleLogin}>

        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) =>
            setUsername(
              e.target.value
            )
          }
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <button type="submit">

          Login

        </button>

      </form>

    </div>
  );
}

export default Login;