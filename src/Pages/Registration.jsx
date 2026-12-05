
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../Contexts/AuthContext";

import {
  validateUsername,
  validateEmail,
  validatePassword,
  validateFullName
} from "../Utilis/Validation";

function Registration() {
  const { register, checkUsername, checkEmail } = useAuth();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    fullName: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    let error = "";

    if (name === "username") {
      error = validateUsername(value);
    } else if (name === "fullName") {
      error = validateFullName(value);
    } else if (name === "email") {
      error = validateEmail(value);
    } else if (name === "password") {
      error = validatePassword(value);
    }

    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  const handleUsernameBlur = async () => {
    if (validateUsername(formData.username)) return;

    try {
      const exists = await checkUsername(formData.username);

      setErrors(prev => ({
        ...prev,
        username: exists ? "Username already exists" : ""
      }));
    } catch (error) {
      setErrors(prev => ({
        ...prev,
        username: "Unable to check username"
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {
      username: validateUsername(formData.username),
      fullName: validateFullName(formData.fullName),
      email: validateEmail(formData.email),
      password: validatePassword(formData.password)
    };

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some(
      error => error !== ""
    );

    if (hasErrors) return;

    setIsLoading(true);

    try {
      const usernameExists = await checkUsername(formData.username);

      if (usernameExists) {
        setErrors(prev => ({
          ...prev,
          username: "Username already exists"
        }));
        return;
      }

      const emailExists = await checkEmail(formData.email);

      if (emailExists) {
        setErrors(prev => ({
          ...prev,
          email: "Email already registered"
        }));
        return;
      }

      await register({
        ...formData,
        avatar: "",
        createdAt: new Date().toISOString()
      });

      navigate("/dashboard");

    } catch (error) {
      alert(error.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg"
      >
        <h1 className="text-3xl font-bold text-center mb-2">
          Create Account
        </h1>

        <p className="text-gray-500 text-center mb-6">
          Register to get started
        </p>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            onBlur={handleUsernameBlur}
            placeholder="Enter username"
            className="w-full border p-3 rounded-lg"
          />
          {errors.username && (
            <p className="text-red-500 text-sm mt-1">
              {errors.username}
            </p>
          )}
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter full name"
            className="w-full border p-3 rounded-lg"
          />
          {errors.fullName && (
            <p className="text-red-500 text-sm mt-1">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
            className="w-full border p-3 rounded-lg"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.email}
            </p>
          )}
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Password</label>

          <div className="flex border rounded-lg overflow-hidden">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="w-full p-3 outline-none"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="px-3 text-sm text-blue-600"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading ? "Creating Account..." : "Register"}
        </button>

        <p className="text-center mt-5 text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-semibold">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Registration;
