import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { forgotPasswordSendMail, reset } from "../../store/auth/authSlice";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isSuccess, isError, message } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isSuccess) {
      toast.success(message, { autoClose: 1000 });
      dispatch(reset());
      navigate("/login");
    } else if (isError) {
      toast.error(message, { autoClose: 1000 });
      dispatch(reset());
    }
    return () => dispatch(reset());
  }, [isSuccess, isError, message, dispatch, navigate]);

  const handlePasswordReset = (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Email is required");
      return;
    }
    dispatch(forgotPasswordSendMail({ email }));
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-[#061224] text-[#7386a8]">
      <div className="flex w-[90%] flex-col items-center rounded-xl bg-[#071B36] py-8 sm:w-2/5 sm:px-6">
        <h1 className="text-3xl font-bold text-white">
          <span className="uppercase text-[#00A3FF]">B</span>id
          <span className="uppercase text-[#00A3FF]">F</span>air
        </h1>
        <p className="m-2 text-xl">Reset your account password</p>
        <p className="my-3 h-[1px] w-[80%] bg-[#747d9340]" />
        <form className="flex w-[90%] flex-col sm:w-[90%]" onSubmit={handlePasswordReset}>
          <label className="my-1 text-lg">Email Address</label>
          <input
            type="email"
            placeholder="Your Email"
            className="focus:border-1 rounded text-white border-[1px] focus:border-[#00A3FF] bg-[#0E294D] px-5 py-3 outline-none mb-2 placeholder-body-text-color"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button
            type="submit"
            className="my-4 font-Roboto outline-none border-none w-full rounded bg-[#00A3FF] px-4 py-3 font-bold hover:bg-color-danger text-white"
          >
            Send Reset Link
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
