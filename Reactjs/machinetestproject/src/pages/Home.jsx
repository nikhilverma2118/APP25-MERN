import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const Home = () => {
  const navigate = useNavigate();

  const schema = yup.object({
    password: yup
      .string()
      .required("Password is required")
      .min(8, "Password must be at least 8 characters")
      .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
      .matches(/[0-9]/, "Password must contain at least one number")
      .matches(
        /[@$!%*?&#]/,
        "Password must contain at least one special character"
      ),

    confirmPassword: yup
      .string()
      .required("Confirm password is required")
      .oneOf([yup.ref("password")], "Passwords must match"),

    pin: yup
      .string()
      .required("Security PIN is required")
      .matches(/^[0-9]{4}$/, "PIN must be exactly 4 digits"),

    recoveryEmail: yup
      .string()
      .required("Recovery email is required")
      .email("Invalid email format"),

    terms: yup.boolean().oneOf([true], "You must accept the terms"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const handlePassword = (userData) => {
    const data = JSON.parse(localStorage.getItem("dataArr")) || [];
    data.push(userData);
    localStorage.setItem("dataArr", JSON.stringify(data));

    Swal.fire({
      title: "Password Updated",
      text: "Your password has been changed successfully.",
      icon: "success",
    });

    navigate("/view");
    reset();
  };

  return (
    <>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <form
              className="card p-4 shadow"
              onSubmit={handleSubmit(handlePassword)}
            >
              <h3 className="text-center mb-4">Account Security</h3>

              {/* Password */}
              <div>
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control mb-2"
                  placeholder="Enter password"
                  {...register("password")}
                />
                <p className="text-danger">{errors.password?.message}</p>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="form-label">Confirm Password</label>
                <input
                  type="password"
                  className="form-control mb-2"
                  placeholder="Confirm password"
                  {...register("confirmPassword")}
                />
                <p className="text-danger">{errors.confirmPassword?.message}</p>
              </div>

              {/* Security PIN */}
              <div>
                <label className="form-label">Security PIN</label>
                <input
                  type="password"
                  className="form-control mb-2"
                  placeholder="4-digit PIN"
                  {...register("pin")}
                />
                <p className="text-danger">{errors.pin?.message}</p>
              </div>

              {/* Recovery Email */}
              <div>
                <label className="form-label">Recovery Email</label>
                <input
                  type="email"
                  className="form-control mb-2"
                  placeholder="Enter recovery email"
                  {...register("recoveryEmail")}
                />
                <p className="text-danger">{errors.recoveryEmail?.message}</p>
              </div>

              {/* Terms & Conditions */}
              <div className="form-check ">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="terms"
                  {...register("terms")}
                />
                <label className="form-check-label" htmlFor="terms">
                  I agree to the Terms & Conditions
                </label>
              </div>
              <p className="text-danger">{errors.terms?.message}</p>

              {/* Submit */}
              <button type="submit" className="btn btn-dark form-control">
                Save Security Details
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
