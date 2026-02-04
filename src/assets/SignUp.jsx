import React from 'react'

const SignUp = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex justify-center px-3 sm:px-4 py-10 relative ">

            <div className="bg-gray-100 border-1 border-gray-200 w-full max-w-[340px] sm:max-w-[280px]  p-4 sm:p-6 shadow-sm   min-h-[200px]">



                <div id="demo" className="mt-auto mb-1 ">

                    <div className="mb-5">
                        <h1 className="font-bold text-3xl text-center mb-1">Signin to your</h1>
                        <h1 className="font-bold text-3xl text-center mb-1">PopX account</h1>

                    </div>
                    <form >
                        <div className="relative mb-6">
                            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-indigo-600 font-medium">
                                Full Name<span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-gray-100"
                            />
                        </div>
                        <div className="relative mb-6">
                            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-indigo-600 font-medium">
                                Phone number<span className="text-red-500">*</span>
                            </label>
                            <input
                                type="phone"
                                placeholder="Enter email address"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-gray-100"
                            />
                        </div>
                        <div className="relative mb-6">
                            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-indigo-600 font-medium">
                                Email Address<span className="text-red-500">*</span>
                            </label>
                            <input
                                type="email"
                                placeholder="Enter email address"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-gray-100"
                            />
                        </div>
                        <div className="relative mb-6">
                            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-indigo-600 font-medium">
                                Password<span className="text-red-500">*</span>
                            </label>
                            <input
                                type="password"
                                placeholder="Your password"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-gray-100"
                            />
                        </div>
                        <div className="relative mb-6">
                            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-indigo-600 font-medium">
                                Company name
                            </label>
                            <input
                                type="text"
                                placeholder="enter your company name"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-gray-100"
                            />
                        </div>
                        <div className="mb-6">
                            <p className="text-sm mb-3">
                                Are you an Agency <span className="text-red-500">*</span>
                            </p>

                            <div className="flex gap-6">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="agency"
                                        className="w-5 h-5 rounded-full border-gray-400 text-indigo-600 focus:ring-indigo-500"
                                    />
                                    <span className="text-sm text-gray-700">Yes</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="agency"
                                        className="w-5 h-5 rounded-full border-gray-400 text-indigo-600 focus:ring-indigo-500"
                                    />
                                    <span className="text-sm text-gray-700">No</span>
                                </label>
                            </div>
                        </div>

                    </form>


                    <div className='py-8'>
                        <a href="#">
                        <button className="w-full text-2xl font-semibold  bg-violet-500 text-white py-1 text-sm sm:text-base rounded-md flex items-center justify-center transition py-2">
                           Create Account
                        </button>
                    </a>
                    </div>



                </div>

            </div>

        </div>
    )
}

export default SignUp