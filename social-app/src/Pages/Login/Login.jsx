import { Button, Form, Input } from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import axios from "axios";
import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import AppButton from "../../Shared/AppButton/AppButton";
import { AuthUserContext } from "../../Context/AuthContextProvider/AuthContextProvider";
import Loading from "../Loading/Loading";


// =====================
// Zod Schema
// =====================
const passwordRegex =
  /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;

const schema = zod.object({
  email: zod.string().email("Please enter a valid email"),
  password: zod
    .string()
    .regex(
      passwordRegex,
      "Password must be at least 8 chars, include uppercase, lowercase, number and special character"
    ),
});

export default function Login() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const { setToken } = useContext(AuthUserContext);
  

  const { handleSubmit, reset, register, formState: { errors } } = useForm({
    mode: "all",
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  async function sendUserLogin(data){
    setIsLoading(true);
    const toastId = toast.loading("Signing in...");

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}users/signin`,
        {
          email: data.email,
          password: data.password,
           
        }
      );
      

      const tokenFromApi = res.data.data?.token;
      if (!tokenFromApi) throw new Error("Token not found");

      localStorage.setItem("token", tokenFromApi);
      setToken(tokenFromApi);

      toast.success(res.data.message || "Login successful!", { id: toastId });
      reset();
      navigate("/posts");
    } catch (err) {
      console.error("API Error:", err);
      const msg = axios.isAxiosError(err)
        ? err.response?.data?.message || "Login failed! Check credentials."
        : "Unexpected error!";
      toast.error(msg, { id: toastId });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative">
      {/* Loading overlay */}
      {isLoading && <Loading />}

      <Form
        onSubmit={handleSubmit(sendUserLogin)}
        className={`w-full max-w-xl flex flex-col gap-4 bg-fuchsia-300 mx-auto mt-8 p-6 rounded-3xl shadow-2xl shadow-fuchsia-500 mb-5 ${
          isLoading ? "opacity-50 pointer-events-none" : ""
        }`}
      >
        <h1 className="text-4xl font-semibold self-center text-fuchsia-900">Login</h1>

        <Input
          {...register("email")}
          isInvalid={!!errors.email}
          errorMessage={errors.email?.message}
          isRequired
          label="Email"
          labelPlacement="outside"
          placeholder="Enter your email"
        />

        <Input
          {...register("password")}
          isInvalid={!!errors.password}
          errorMessage={errors.password?.message}
          isRequired
          label="Password"
          labelPlacement="outside"
          type="password"
          autoComplete="new-password"
          placeholder="Enter your password"
        />

        <div className="flex flex-col gap-4 w-full">
          <AppButton
            color="secondary"
            type="submit"
            isLoading={isLoading}
            disabled={isLoading}
          >
            Submit
          </AppButton>
          <AppButton type="button" variant="flat" onClick={() => reset()}>
            Reset
          </AppButton>
        </div>
      </Form>
    </div>
  );
}
