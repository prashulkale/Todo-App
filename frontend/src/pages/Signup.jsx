import { useForm } from "react-hook-form";
import Input from "../components/Input";
import Button from "../components/Button";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { setCredentials } from "../redux/features/auth/authSlice";
import { useDispatch } from "react-redux";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const baseURL = import.meta.env.VITE_BACKEND_BASE_URL;

const createUser = async (userData) => {
  const { data } = await axios.post(`${baseURL}/api/v1/user/signup`, userData);
  return data;
};

const signupSchema = z
  .object({
    firstname: z.string().min(1, "first name is required"),
    lastname: z.string().min(1, "last name is required"),
    email: z.string().email("invalid email address"),
    password: z.string().min(8, "password atleast should be of 8 characters"),
    confirmPassword: z
      .string()
      .min(8, "confirm password atleast should be of 8 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

function Signup() {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      firstname: "",
      lastname: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(signupSchema),
  });

  const mutation = useMutation({
    mutationFn: createUser,
    onSuccess: (data) => {
      // Dispatch the user data to Redux store
      dispatch(setCredentials(data));
      queryClient.setQueryData(["user"], data);
      toast.success("Signup successful");
      navigate("/");
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message || "An error occurred during signup"
      );
    },
  });

  const signup = (data) => {
    mutation.mutate(data);
  };

  return (
    <div className="flex items-center justify-center bg-zinc-800 p-6">
      <div className="mx-auto w-full max-w-md rounded-2xl bg-zinc-900 shadow-lg p-4 md:p-8 mt-10 md:mt-4">
        {/* Title */}
        <h2 className="text-3xl font-extrabold text-center mb-6 text-blue-500">
          Signup
        </h2>

        <form onSubmit={handleSubmit(signup)} className="space-y-4">
          {/* First Name */}
          <div>
            <Input
              placeholder="First Name"
              {...register("firstname")}
              className="w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-700 
                 text-white placeholder-gray-400 
                 focus:bg-zinc-800 focus:ring-2 focus:ring-blue-500 
                 focus:border-blue-500 transition"
            />
            {errors.firstname && (
              <p className="text-red-500 text-xs mt-1">
                {errors.firstname.message}
              </p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <Input
              placeholder="Last Name"
              {...register("lastname")}
              className="w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-700 
                 text-white placeholder-gray-400 
                 focus:bg-zinc-800 focus:ring-2 focus:ring-blue-500 
                 focus:border-blue-500 transition"
            />
            {errors.lastname && (
              <p className="text-red-500 text-xs mt-1">
                {errors.lastname.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <Input
              placeholder="Email"
              type="email"
              {...register("email")}
              className="w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-700 
                 text-white placeholder-gray-400 
                 focus:bg-zinc-800 focus:ring-2 focus:ring-blue-500 
                 focus:border-blue-500 transition"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <Input
              type="password"
              placeholder="Password"
              {...register("password")}
              className="w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-700 
                 text-white placeholder-gray-400 
                 focus:bg-zinc-800 focus:ring-2 focus:ring-blue-500 
                 focus:border-blue-500 transition"
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <Input
              type="password"
              placeholder="Confirm Password"
              {...register("confirmPassword")}
              className="w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-700 
                 text-white placeholder-gray-400 
                 focus:bg-zinc-800 focus:ring-2 focus:ring-blue-500 
                 focus:border-blue-500 transition"
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-xs mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-all duration-300 shadow-md"
          >
            {isSubmitting ? "Signing up..." : "Signup"}
          </Button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-400 mt-6 text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-500 hover:text-blue-400 font-medium transition"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
