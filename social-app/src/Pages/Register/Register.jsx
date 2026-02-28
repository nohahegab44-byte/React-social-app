import { Form, Input, Select, SelectItem } from "@heroui/react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import AppButton from "../../Shared/AppButton/AppButton";
import Loading from "../Loading/Loading";


// =====================
// Zod Schema
// =====================
const passwordRegex =
  /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;

const schema = zod
  .object({
    name: zod
      .string()
      .nonempty("Name is required")
      .regex(/^[A-Za-z ]{3,20}$/, "Name must be 3–20 letters"),

    username: zod
      .string()
      .trim()
      .nonempty("User Name is required")
      .regex(
        /^[A-Za-z0-9_]{3,20}$/,
        "User Name must be 3–20 characters (letters, numbers, underscore)"
      ),

    email: zod.string().email("Please enter a valid email"),

    password: zod.string().regex(
      passwordRegex,
      "Password must be at least 8 chars, include uppercase, lowercase, number and special character"
    ),

    rePassword: zod.string(),

    dateOfBirth: zod.string().nonempty("Date of Birth is required"),

    gender: zod.enum(["male", "female"], {
      errorMap: () => ({ message: "Gender is required" }),
    }),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

// =====================
// Register Component
// =====================
export default function Register() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const {
    handleSubmit,
    reset,
    register,
    control,
    formState: { errors },
  } = useForm({
    mode: "all",
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: undefined,
    },
  });

  const sendUserRegister = async (data) => {
    setIsLoading(true);
    const toastId = toast.loading("Submitting...");

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}users/signup`,
        data
      );

      toast.success(res.data.message, { id: toastId });
      reset();
      navigate("/login");
    } catch (err) {
      console.log("API Error Response:", err.response?.data);
      toast.error(
        err.response?.data?.message || "Registration failed!",
        { id: toastId }
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative">
    
      {isLoading && <Loading />}

      <Form
        onSubmit={handleSubmit(sendUserRegister)}
        className={`w-full max-w-xl flex flex-col gap-4 bg-fuchsia-300 mx-auto mt-8 p-6 rounded-3xl shadow-2xl shadow-fuchsia-500 mb-5 ${
          isLoading ? "opacity-50 pointer-events-none" : ""
        }`}
      >
        <h1 className="text-4xl font-semibold self-center text-fuchsia-900">
          Register
        </h1>

        {/* Name */}
        <Input
          {...register("name")}
          isInvalid={!!errors.name}
          errorMessage={errors.name?.message}
          isRequired
          label="Name"
          labelPlacement="outside"
          placeholder="Enter your Name"
        />

        {/* Username */}
        <Input
          {...register("username")}
          isInvalid={!!errors.username}
          errorMessage={errors.username?.message}
          isRequired
          label="User Name"
          labelPlacement="outside"
          placeholder="Enter your User Name"
        />

        {/* Email */}
        <Input
          {...register("email")}
          isInvalid={!!errors.email}
          errorMessage={errors.email?.message}
          isRequired
          label="Email"
          labelPlacement="outside"
          placeholder="Enter your email"
        />

        {/* Password */}
        <Input
          {...register("password")}
          isInvalid={!!errors.password}
          errorMessage={errors.password?.message}
          isRequired
          label="Password"
          labelPlacement="outside"
          type="password"
          placeholder="Enter your Password"
        />

        {/* Confirm Password */}
        <Input
          {...register("rePassword")}
          isInvalid={!!errors.rePassword}
          errorMessage={errors.rePassword?.message}
          isRequired
          label="Confirm Password"
          labelPlacement="outside"
          type="password"
          placeholder="Confirm Password"
        />

        {/* Date of Birth */}
        <Controller
          name="dateOfBirth"
          control={control}
          render={({ field, fieldState }) => (
            <Input
              {...field}
              isRequired
              isInvalid={!!fieldState.error}
              errorMessage={fieldState.error?.message}
              label="Date of Birth"
              labelPlacement="outside"
              type="date"
              max={new Date().toISOString().split("T")[0]}
            />
          )}
        />

        {/* Gender */}
        <Controller
          name="gender"
          control={control}
          render={({ field, fieldState }) => (
            <Select
              {...field}
              label="Gender"
              labelPlacement="outside"
              placeholder="Select Your Gender"
              selectedKeys={field.value ? [field.value] : []}
              isInvalid={!!fieldState.error}
              errorMessage={fieldState.error?.message}
            >
              <SelectItem key="male">Male</SelectItem>
              <SelectItem key="female">Female</SelectItem>
            </Select>
          )}
        />

        <p>
          Already Have Account?{" "}
          <Link to="/login" className="text-blue-500 font-semibold">
            Login
          </Link>
        </p>

        <div className="flex flex-col gap-4 w-full">
          <AppButton
            type="submit"
            color="secondary"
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
