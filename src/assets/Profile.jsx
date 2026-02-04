import React from "react";
import { Camera } from "lucide-react";
import m1 from "../assets/img/m1.jpg";

const Profile = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex justify-center px-4 py-10">
            <div className="bg-gray-100 border border-gray-200 w-full max-w-sm shadow-sm ">
                <div className="bg-white px-5 py-4 border-b border-gray-200 rounded-t-lg">
                    <h2 className="text-lg font-semibold text-gray-800">
                        Profile Settings
                    </h2>
                </div>
                <div className="p-5">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="relative">
                            <img
                                src={m1}
                                alt="User"
                                className="w-14 h-14 rounded-full object-cover"
                            />

                            <button className="absolute bottom-0 right-0 bg-indigo-600 p-1.5 rounded-full text-white shadow-md hover:bg-indigo-700 transition">
                                <Camera size={8} />
                            </button>
                        </div>


                        <div>
                            <h3 className="font-semibold text-gray-800">Sarah Johnson</h3>
                            <p className="text-sm text-gray-500">profile@gmail.com</p>
                        </div>

                    </div>


                    <p className="text-gray-600 text-sm leading-relaxed">
                        “This platform completely changed the way I manage my workflow. The
                        interface is clean, easy to use, and saves me so much time every day!”
                    </p>

                    <div className="-mx-5 border-t border-gray-300 my-4"></div>

                </div>
            </div>

        </div>
    );
};

export default Profile;
