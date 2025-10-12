import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { register, reset } from "../../store/auth/authSlice";

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading, isError, isSuccess, message } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isSuccess) {
      toast.success("Registration successful", { autoClose: 1000 });
      dispatch(reset());
      navigate("/login");
    } else if (isError) {
      toast.error(message, { autoClose: 1000 });
      dispatch(reset());
    }
  }, [isSuccess, isError, message, dispatch, navigate]);

  const handleRegister = (e) => {
    e.preventDefault();

    const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!emailRegex.test(formData.email)) {
      toast.error("Email format is invalid", { autoClose: 1000 });
      return;
    }
    if (!passwordRegex.test(formData.password)) {
      toast.error(
        "Password must contain at least 8 characters, one uppercase, one lowercase, one number, and one special character",
        { autoClose: 1000 }
      );
      return;
    }

    dispatch(register(formData));
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#061224] text-[#7386a8]">
      <div className="flex w-[90%] flex-col items-center justify-center rounded-xl bg-[#071B36] py-8 sm:w-2/5 sm:px-6">
        <h1 className="text-3xl font-bold text-white">
          <span className="uppercase text-[#00A3FF]">B</span>id
          <span className="uppercase text-[#00A3FF]">F</span>air
        </h1>
        <p className="m-2 text-xl">Create your new account</p>
        <p className="my-3 h-[1px] w-[80%] bg-[#747d9340]" />
        <form className="overflow-hidden flex w-[90%] flex-col sm:w-[90%]" onSubmit={handleRegister}>
          <label className="my-1 text-lg">Full Name</label>
          <input
            type="text"
            placeholder="Your Name"
            className="w-full pl-5 py-3 rounded text-white bg-[#0E294D] placeholder-body-text-color outline-none mb-3 border border-border-info-color focus:border-theme-color"
            name="fullName"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            required
            minLength={5}
          />
          <label className="my-1 text-lg">Email Address</label>
          <input
            type="email"
            placeholder="Your Email"
            className="w-full pl-5 py-3 rounded text-white bg-[#0E294D] placeholder-body-text-color outline-none mb-3 border border-border-info-color focus:border-theme-color"
            name="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <label className="my-1 text-lg">Password</label>
          <div className="pr-3 overflow-hidden flex justify-between items-center w-full rounded bg-[#0E294D] outline-none mb-4 border border-border-info-color">
            <input
              type="password"
              placeholder="Your Password"
              className="w-full pl-5 py-3 bg-[#0E294D] text-white placeholder-body-text-color outline-none"
              name="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="my-4 font-Roboto outline-none border-none w-full rounded bg-[#00A3FF] px-4 py-3 font-bold hover:bg-color-danger text-white"
          >
            {isLoading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>

        <p>
          Already have an account?{" "}
          <Link to="/login" className="font-bold text-[#29B6F6] hover:text-color-danger">
            Sign In.
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
