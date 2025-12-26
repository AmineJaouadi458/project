import React, { useRef, useState } from "react";
import appAxios from "../utils/appAxios";
import { toast } from "react-toastify";

const SignUp = () => {
  const [Form, Setform] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });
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
    if (!Form.name) {
      newError.name = "name is required";
    } else if (Form.name.length < 4) {
      newError.name = "name should be more then 4 caracters";
    }

    if (!Form.email) {
      newError.email = "email is required";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(Form.email)) {
      newError.email = "email must be email";
    }

    if (!Form.phone) {
      newError.phone = "phone is required";
    } else if (isNaN(Form.phone)) {
      newError.phone = "phone is phone must be a number";
    } else if (Form.phone.length != 8) {
      newError.phone = "phone must be 8 numbers";
    }

    if (!Form.password) {
      newError.password = "password is required";
    } else if (!/(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}/.test(Form.password)) {
      newError.password =
        "your password should be strong containig  at least 8caracters and including number(1..9) and Uppercase(A..Z) and symboles(.*/....)";
    }
    SetErrors(newError)
    Error.current=newError
    return newError
    
  };
  const handlesubmit = async (e) => {
    e.preventDefault();
Validation()
console.log(Error.current)
    if (Object.keys(Error.current).length == 0) {
      console.log(Object.keys(Error).length == 0);
      toast.promise(
        appAxios
          .post("/user/register", Form)
          .then((res) => console.log(res.data))
      ,{pending:"loading",error:"something went wrong",success:"success"})
    }
  };
  return (
    <div className="flex justify-center items-center h-screen bg-gray-900">
      <div className="border-emerald-400  border-4  rounded-5 p-6 w-72 md:w-96  lg:w-150 rounded-lg shadow-lg mt-10">
        <h1 className="text-center text-3xl text-white mb-6">Sign Up</h1>
        <form
          className="flex flex-col gap-6 text-white"
          onSubmit={handlesubmit}
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-lg">
              Enter your name:
            </label>
            <input
              onChange={handlchange}
              type="text"
              id="name"
              name="name"
              className="p-2 rounded border-2 border-cyan-950 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <p className="text-red-700"> {Error?.current?.name}</p>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="phone" className="text-lg">
              Enter your phone number:
            </label>
            <input
              onChange={handlchange}
              type="text"
              id="phone"
              className="p-2 rounded border-2 border-cyan-950 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              name="phone"
            />
            <p className="text-red-700"> {Error?.current?.phone}</p>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-lg">
              Enter your email:
            </label>
            <input
              id="email"
              className="p-2 rounded border-2 border-cyan-950 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              name="email"
              onChange={handlchange}
            />
            <p className="text-red-700"> {Error?.current?.email}</p>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-lg">
              Enter your password:
            </label>
            <input
              type="password"
              id="password"
              className="p-2 rounded border-2 border-cyan-950 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              name="password"
              onChange={handlchange}
            />
            <p className="text-red-700"> {Error?.current?.phone}</p>
          </div>

          <button
            type="submit"
            className="bg-cyan-500 text-white p-2 rounded-lg mt-4 hover:bg-cyan-600"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
