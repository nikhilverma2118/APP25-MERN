import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const schema = yup.object({
    name: yup.string().required("Name is required"),

    uname: yup
      .string()
      .required("Username is required")
      .matches(/^[a-zA-Z0-9]+$/, "Username cannot contain spaces or symbols"),

    email: yup
      .string()
      .required("Email is required")
      .email("Invalid email format"),

    mobile: yup
      .string()
      .required("Mobile is required")
      .matches(/^[0-9]{10}$/, "Mobile number must be exactly 10 digits"),

    age: yup
      .number()
      .typeError("Age must be a number")
      .required("Age is required")
      .integer("Age must be an integer")
      .min(18, "Age must be at least 18")
      .max(80, "Age must be below 80"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const handleRegister = (formData) => {
    const data = JSON.parse(localStorage.getItem("dataArr")) || [];
    data.push(formData);
    localStorage.setItem("dataArr", JSON.stringify(data));

    Swal.fire({
      title: "Registration",
      text: "User Logged In",
      icon: "success",
    });

    navigate("/view");
    reset();
  };
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-sm-3"></div>
          <div className="col-sm-6">
            <form
              className="card p-3 mt-5"
              onSubmit={handleSubmit(handleRegister)}
            >
              <h1 className="text-center mb-4">Identity Form</h1>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                className="form-control mb-2"
                {...register("name")}
              />
              <p className="text-danger">{errors.name?.message}</p>
              <input
                type="text"
                name="uname"
                placeholder="Enter your username"
                className="form-control mb-2"
                {...register("uname")}
              />
              <p className="text-danger">{errors.uname?.message}</p>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="form-control mb-2"
                {...register("email")}
              />
              <p className="text-danger">{errors.email?.message}</p>

              <input
                type="number"
                name="age"
                placeholder="Enter your age"
                className="form-control mb-2"
                {...register("age")}
              />
              <p className="text-danger">{errors.age?.message}</p>
              <input
                type="tel"
                name="mobile"
                placeholder="Enter your mobile number"
                className="form-control mb-2"
                {...register("mobile")}
              />
              <p className="text-danger">{errors.mobile?.message}</p>
              <input
                type="submit"
                value="Submit"
                className="form-control btn btn-info"
              />
            </form>
          </div>
          <div className="col-sm-3"></div>
        </div>
      </div>
    </>
  );
};

export default Home;
