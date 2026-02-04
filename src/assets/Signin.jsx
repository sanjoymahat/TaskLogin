import React from 'react'
import { Link } from 'react-router-dom'


const Signin = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex justify-center px-3 sm:px-4 py-10 relative ">

            <div className="bg-gray-100 border-1 border-gray-200 w-full max-w-[340px] sm:max-w-[280px]  p-4 sm:p-6 shadow-sm   min-h-[200px]">



                <div id="demo" className="mt-auto mb-2 ">                   
                    <div className="mb-5">
                        <h1 className="font-bold text-3xl text-center mb-1">Signin to your</h1>
                        <h1 className="font-bold text-3xl text-center mb-1">PopX account</h1>
                        <p className="text-xl text-gray-500 text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>

                    </div>
                    <form action="">                      
                        <div className="relative mb-6">
                            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-indigo-600 font-medium">
                                Email Address
                            </label>
                            <input
                                type="email"
                                placeholder="Enter email address"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-gray-100"
                            />
                        </div>
                        <div className="relative mb-6">
                            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-indigo-600 font-medium">
                                Password
                            </label>
                            <input
                                type="password"
                                placeholder="Your password"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-gray-100"
                            />
                        </div>

                    </form>


                    <Link to="/profile">
                        <button className="w-full text-2xl font-semibold  bg-gray-300 text-white py-1 text-sm sm:text-base rounded-md flex items-center justify-center transition py-4">
                            Login
                        </button>
                    </Link>



                </div>

            </div>

        </div>
    )
}

export default Signin