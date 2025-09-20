import axios from "axios";
import Button from "./Button";
import { BiTask } from "react-icons/bi";
import { IoIosLogOut } from "react-icons/io";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout } from "../redux/features/auth/authSlice";

const baseURL = import.meta.env.VITE_BACKEND_BASE_URL;

const logoutUser = async () => {
  const { data } = await axios.post(`${baseURL}/api/v1/user/logout`);
  return data;
};

const Header = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userinfo = useSelector((state) => state.auth.userInfo);

  const isLoginPage = window.location.pathname === "/login";
  const isSignupPage = window.location.pathname === "/signup";

  const mutation = useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      dispatch(logout());
      queryClient.setQueryData(["user"]);
      toast.success("Logout successful");
      navigate("/login");
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message || "An error occurred during login"
      );
    },
  });

  return (
    <div className="bg-zinc-800 border-b border-zinc-700">
      <div className="flex justify-between items-center text-white py-4 px-6 md:px-10">
        {/* Logo */}
        <div className="flex items-center gap-2 md:gap-4">
          <Link to={"/"}>
    
          
          <span className="text-base md:text-xl font-semibold">
            Todo Manager
          </span>
          </Link>
        </div>

        {/* Auth Buttons */}
        <div className="flex gap-2 md:gap-4">
          {!userinfo?.email ? (
            <>
              <Link to={"/login"}>
                <Button
                  className={`px-4 md:px-6 py-1.5 md:py-2 rounded-md text-sm md:text-base transition-all duration-300 ${
                    isLoginPage
                      ? "bg-transparent border border-gray-200 text-white shadow-lg"
                      : "bg-zinc-700 hover:bg-zinc-600 text-white shadow-inner"
                  }`}
                  style={{
                    boxShadow: isLoginPage
                      ? "6px 6px 14px rgba(0,0,0,0.65), -4px -4px 12px rgba(255,255,255,0.03)"
                      : undefined,
                  }}
                >
                  Login
                </Button>
              </Link>
              <Link to={"/signup"}>
                <Button
                  className={`px-4 md:px-6 py-1.5 md:py-2 rounded-md text-sm md:text-base transition-all duration-300 ${
                    isSignupPage
                      ? "bg-transparent border border-gray-200 text-white shadow-lg"
                      : "bg-zinc-700 hover:bg-zinc-600 text-white shadow-inner"
                  }`}
                  style={{
                    boxShadow: isSignupPage
                      ? "6px 6px 14px rgba(0,0,0,0.65), -4px -4px 12px rgba(255,255,255,0.03)"
                      : undefined,
                  }}
                >
                  Signup
                </Button>
              </Link>
            </>
          ) : ( 


           <>
           <span className="text-sm capitalize  md:text-base">
         Hi,   {userinfo.firstname}
           </span>
           
            <Button
              onClick={() => mutation.mutate()}
              style={{
                background: "#ef1b1bc1",
                boxShadow:
                  "6px 6px 14px rgba(0,0,0,0.65), -4px -4px 12px rgba(255,255,255,0.03)",
              }}
              className="px-2 md:px-3 py-1.5 md:py-2 text-white rounded-md text-sm md:text-base transition-all duration-300 hover:brightness-110"
            >
               <IoIosLogOut />
            </Button>
           </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
