import React from "react";
import { Link } from "react-router-dom";
import Logo from "../../assets/logo.png";
import { useState } from "react";

function AuthForm({
  title,
  handleSignUp,
  email,
  setEmail,
  password,
  setPassword,
  username,
  setUsername,
}) {
  const isLogin = title === "Login";

  return (
    <div
      className="w-full h-screen flex justify-center items-center"
      style={{
        background: "linear-gradient(to right, #0a072e, #5c30d5, #04d9ff)",
      }}
    >
      <div className="bg-white w-[400px] p-10 rounded-lg shadow-lg text-center">
        <img src={Logo} className="w-20 mx-auto mb-5" />

        {/* EMAIL */}
        <input
          className="border w-full p-2 rounded mb-4"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* SignUp*/}
        {!isLogin && (
          <input
            className="border w-full p-2 rounded mb-4"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        )}

        {/* PASSWORD */}
        <input
          type="password"
          className="border w-full p-2 rounded mb-4"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* BUTTON */}
        {isLogin ? (
          <button
            className="bg-blue-600 text-white w-full py-2 rounded-lg mb-4"
            // khi click button,
          >
            Login
          </button>
        ) : (
          <button
            onClick={() => handleSignUp()}
            className="bg-blue-600 text-white w-full py-2 rounded-lg mb-4"
            // khi click button,
          >
            Sign Up
          </button>
        )}

        {/* SWITCH */}
        {isLogin ? (
          <div>
            Don't have an account?
            <Link to="/signup" className="text-blue-600 ml-1">
              Signup
            </Link>
          </div>
        ) : (
          <div>
            Already have an account?
            <Link to="/login" className="text-blue-600 ml-1">
              Login
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default AuthForm;
