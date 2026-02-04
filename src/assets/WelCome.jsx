import React from "react";
import { Link } from "react-router-dom";

const WelCome = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex justify-center px-3 sm:px-4 py-10">
      <div className="bg-gray-100 border border-gray-200 w-full max-w-[340px] sm:max-w-[280px] p-4 sm:p-6 shadow-sm flex flex-col min-h-[200px]">
        
        <div className="mt-auto mb-2">
          <div className="mb-5">
            <h1 className="font-bold text-xl text-center mb-1">Welcome to Popx</h1>
            <p className="text-sm text-gray-500 text-center">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
          </div>

          <Link to="/signup">
            <button className="w-full font-semibold bg-violet-700 text-white py-1 text-sm sm:text-base rounded-md flex items-center justify-center transition mb-2">
              Create Account
            </button>
          </Link>

          <Link to="/signin">
            <button className="w-full font-semibold bg-violet-300 text-black py-1 text-sm sm:text-base rounded-md flex items-center justify-center transition">
              Already Registered? Login
            </button>
          </Link>

        </div>
      </div>
    </div>
  );
};

export default WelCome;
