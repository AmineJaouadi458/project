import React, { useRef, useState } from "react";
import { toast } from "react-toastify";
import appAxios from "../utils/appAxios";
import {useAuthstore} from "../store";
import { Navigate } from "react-router";

const SignIn = () => {
  const [Form, Setform] = useState({
    email: "",
    password: "",
  });

  const login = useAuthstore((state) => state.login);
  const user = useAuthstore((state) => state.user);
  const Error = useRef();
  const [Errors, SetErrors] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });
  const handlchange = (e) => {
    Setform({ ...Form, [e.target.name]: e.target.value });
  };
  const Validation = () => {
    const newError = {};
    if (!Form.email) {
      newError.email = "email is required";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(Form.email)) {
      newError.email = "email must be email";
    }
    if (!Form.password) {
      newError.password = "password is required";
    } else if (!/(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}/.test(Form.password)) {
      newError.password =
        "your password should be strong containig  at least 8caracters and including number(1..9) and Uppercase(A..Z) and symboles(.*/....)";
    }
    SetErrors(newError);
    Error.current = newError;
    return newError;
  };
  const handlesubmit = async (e) => {
    e.preventDefault();
    Validation();
    console.log(Error);

    if (Object.keys(Error.current).length == 0) {
      console.log(Error);
      toast.promise(
        appAxios
          .post("/user/login", Form)
          .then((res) => {
            login(res.data.data);

          })
          .then(() => console.log("user data", user))
          .catch(e=>console.log(e)),
        {
          pending: "loading",
          error: "something went wrong",
          success: "success",
        }
      );
    }

  };
  if(user?.name?.length)
    return <Navigate to={"/"}/>
  return (
    <div className="flex justify-center items-center h-screen bg-gray-900">
      <div className="border-emerald-400  border-4  rounded-5 p-6 w-72 md:w-96  lg:w-150 rounded-lg shadow-lg mt-4 ">
        <h1 className="text-center text-3xl text-white mb-6">Sign In</h1>
        <form
          className="flex flex-col gap-6 text-white"
          onSubmit={handlesubmit}
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-lg">
              Enter your email:
            </label>
            <input onChange={handlchange} id="email" name="email" />
            <p className="text-red-700"> {Error?.current?.email}</p>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-lg">
              Enter your password:
            </label>
            <input
              onChange={handlchange}
              id="password"
              name="password"
              className="p-2 rounded border-2 border-cyan-950 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <p className="text-red-700"> {Error?.current?.password}</p>
          </div>

          <button
            type="submit"
            className="bg-cyan-500 text-white p-2 rounded-lg mt-4 hover:bg-cyan-600"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignIn;
