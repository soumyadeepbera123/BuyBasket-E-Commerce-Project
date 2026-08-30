import React, { useState } from "react";

const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

 const initialdata={
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  };
  const [formData, setFormData] = useState(initialdata);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignUp) {
      if (formData.password !== formData.confirmPassword) {
        alert("Passwords do not match!");
        return;
      }
      else
      {
        alert("Signup successful....");
      }

      console.log("Sign Up Data:", formData);
    } else {
      console.log("Sign In Data:", {
        email: formData.email,
        password: formData.password,
      });

      alert("Signin successful....");
    }
 setFormData(initialdata);

  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md mt-20">

        {/* Logo / Brand */}
        <div className="text-center mb-6">
          <div className="flex justify-center items-center gap-2">
            
            {/* BuyBasket Bag Logo */}
            

            <h1 className="text-3xl font-bold text-gray-800">
             <span className="text-orange-500">Buy</span>Basket
            </h1>
          </div>

          <p className="text-gray-500 mt-2">
            {isSignUp
              ? "Create your BuyBasket account"
              : "Welcome back to BuyBasket"}
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-white rounded-2xl shadow-xl p-7">

          {/* Toggle */}
          <div className="flex bg-gray-100 rounded-lg p-1 mb-7">

            <button
              onClick={() => setIsSignUp(false)}
              className={`w-1/2 py-2.5 rounded-md font-medium transition ${
                !isSignUp
                  ? "bg-white text-orange-500 shadow"
                  : "text-gray-500"
              }`}
            >
              Sign In
            </button>

            <button
              onClick={() => setIsSignUp(true)}
              className={`w-1/2 py-2.5 rounded-md font-medium transition ${
                isSignUp
                  ? "bg-white text-orange-500 shadow"
                  : "text-gray-500"
              }`}
            >
              Sign Up
            </button>

          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>

            {/* Name - Sign Up Only */}
            {isSignUp && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                />
              </div>
            )}

            {/* Email */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
              />
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-orange-500"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>
            </div>

            {/* Confirm Password */}
            {isSignUp && (
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password
                </label>

                <input
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                />
              </div>
            )}

            {/* Forgot Password */}
            {!isSignUp && (
              <div className="flex justify-end mb-5">
                <button
                  type="button"
                  className="text-sm text-orange-500 hover:text-orange-600"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition duration-200"
            >
              {isSignUp ? "Create Account" : "Sign In"}
            </button>

          </form>

          {/* Bottom Text */}
          <div className="text-center mt-6 text-sm text-gray-500">

            {isSignUp ? (
              <>
                Already have an account?{" "}
                <button
                  onClick={() => setIsSignUp(false)}
                  className="text-orange-500 font-semibold hover:underline"
                >
                  Sign In
                </button>
              </>
            ) : (
              <>
                Don't have an account?{" "}
                <button
                  onClick={() => setIsSignUp(true)}
                  className="text-orange-500 font-semibold hover:underline"
                >
                  Create Account
                </button>
              </>
            )}

          </div>

        </div>

      

      </div>
    </div>
  );
};

export default Auth;