'use client';
import React, { useState } from "react";
import LoginForm from "./LoginForm";

export const AuthForm = () => {
  const [mode, setmode] = useState('login');
  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-2 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">
          {mode === "reset" ? "Reset Password" : mode === "login" ? "Login" : "Sign Up"}
        </h1>
        <h1 className="text-sm text-muted-foreground">
          {mode === "reset" ? "Enter your email below to reset your password" : mode === "login" ? "Enter your email below to login to your account" : "Enter your information below to create an account"}
        </h1>
      </div>
      {
        mode === "login" && <LoginForm/>
      }
      {
        mode === "signup" && <span>SignUp Form</span>
      }
      {
        mode === "reset" && <span>Reset Password Form</span>
      }
    </div>
  );
};
