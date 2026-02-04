import React from "react";
import { Routes, Route } from "react-router-dom";

import SignUp from "./assets/SignUp";
import WelCome from "./assets/WelCome";
import Signin from "./assets/Signin";
import Profile from "./assets/Profile";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<WelCome />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
};

export default App;
