import React from "react";
import { Link } from "react-router";
import {useAuthstore} from "../store";
import { baseUrl } from "../utils/appAxios";
const Navbar = () => {
const{logout,user}=useAuthstore()
  return (
    <div className=" my-4 w-full mt-4 sticky top-0 overflow-hidden z-3">
      <div className="   w-[95%] flex gap-4 items-center justify-content-center justify-between mx-auto bg-indigo-950 h-20 border-2 my-auto py-auto border-emerald-400  rounded-2xl px-4 ">
        <div>
          <img className="h-18 w-auto" src="Logo-nav.jpg" alt="Your Company" />
        </div>
        <div className="flex gap-3 items-center">
          <Link to={"/"}>
            <h1 className="text-2xl text-white">Home</h1>
          </Link>
          <Link to="/car">
            <h1 className="text-2xl text-white">Cars</h1>
          </Link>
          {user?.name?.length ? (
            <div className="flex gap-3 text-white items-center justify-content-between ">
              <div>
              <span className="flex  flex-col   justify-content-center "> {<img src={baseUrl + user.avatar} className="h-8 w-8 mx-auto bg-white rounded-full"/>} {user.name} </span>
              </div>
              <div>
              <button onClick={logout} className="text-white text-xl bg-emerald-500 px-2 rounded-xl uppercase">
            
                logout
              </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/Signin">
                <h1 className="text-2xl text-white">Singin</h1>
              </Link>
              <Link to="/Signup">
                <h1 className="text-2xl text-white">Singup</h1>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
