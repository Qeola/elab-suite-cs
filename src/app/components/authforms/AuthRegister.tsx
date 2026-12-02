"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Label, Progress, TextInput } from "flowbite-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { HiEye, HiEyeOff } from "react-icons/hi";
import { z } from "zod";
import AuthLoadingButton from "@/app/components/resuable/button/AuthLoading";
import AuthButton from "@/app/components/resuable/button/AuthButton";
import { useRegisterMutation } from "@/utils/hooks/useAuth";

const schema = z.object({
  name: z.string().min(1, "Full Name is required"),
  company_name: z.string().min(1, "Company Name is required"),
  email: z
    .string()
    .email("Invalid email format")
    .min(1, "Email Address is required"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/\d/, "Password must contain a number")
    .regex(
      /[!@#$%^&*(),.?":{}|<>]/,
      "Password must contain a special character",
    ),
});
type FormValues = z.infer<typeof schema>;

const AuthRegister = () => {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, touchedFields },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", company_name: "", email: "", password: "" },
  });
  const password = useWatch({ control, name: "password" }) || "";
  const mutation = useRegisterMutation();

  const conditions = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /\d/.test(password),
    /[!@#$%^&*(),.?":{}|<>]/.test(password),
  ];
  const progress = Math.floor(
    (conditions.filter(Boolean).length / conditions.length) * 100,
  );
  const progressColor =
    progress <= 25
      ? "error"
      : progress <= 50
      ? "warning"
      : progress <= 70
      ? "primary"
      : "success";
  const progressStrength =
    progress <= 25
      ? "Weak"
      : progress <= 50
      ? "Fair"
      : progress <= 70
      ? "Good"
      : "Strong";

  return (
    <form
      className="mt-6"
      onSubmit={handleSubmit((values) =>
        mutation.mutate(values, {
          onSuccess: () => {
            reset();
            console.log("Submitted Data:", values);
          },
        }),
      )}
    >
      <div className="mb-4">
        <Label htmlFor="name" value="Full Name *" className="mb-2 block" />
        <TextInput
          id="name"
          type="text"
          {...register("name")}
          className={`form-control w-full ${
            touchedFields.name && errors.name ? "error" : ""
          }`}
          sizing="lg"
        />
        {errors.name && (
          <div className="text-red-500 text-sm mt-1">{errors.name.message}</div>
        )}
      </div>
      <div className="mb-4">
        <Label
          htmlFor="company_name"
          value="Company Name *"
          className="mb-2 block"
        />
        <TextInput
          id="company_name"
          type="text"
          {...register("company_name")}
          className={`form-control w-full ${
            touchedFields.company_name && errors.company_name ? "error" : ""
          }`}
          sizing="lg"
        />
        {errors.company_name && (
          <div className="text-red-500 text-sm mt-1">
            {errors.company_name.message}
          </div>
        )}
      </div>
      <div className="mb-4">
        <Label
          htmlFor="email"
          value="Email Address *"
          className="mb-2 block"
        />
        <TextInput
          id="email"
          type="text"
          {...register("email")}
          className={`form-control w-full ${
            touchedFields.email && errors.email ? "error" : ""
          }`}
          sizing="lg"
        />
        {errors.email && (
          <div className="text-red-500 text-sm mt-1">{errors.email.message}</div>
        )}
      </div>
      <div className="mb-4">
        <Label
          htmlFor="password"
          value="Password *"
          className="mb-2 block"
        />
        <div className="relative w-full">
          <TextInput
            id="password"
            {...register("password")}
            sizing="lg"
            type={showPassword ? "text" : "password"}
            className={`form-control w-full ${
              touchedFields.password && errors.password ? "error" : ""
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            className="absolute inset-y-0 right-3 flex items-center text-gray-500"
          >
            {showPassword ? <HiEyeOff size={22} /> : <HiEye size={22} />}
          </button>
        </div>
        {password !== "" && (
          <div className="mt-3">
            <Progress
              progress={progress}
              textLabel={progressStrength}
              size="lg"
              color={progressColor as "error" | "warning" | "primary" | "success"}
              labelText
            />
          </div>
        )}
        {errors.password && (
          <div className="text-red-500 text-sm mt-1">{errors.password.message}</div>
        )}
      </div>
      <div className="mt-6">
        {mutation.isPending ? (
          <AuthLoadingButton />
        ) : (
          <AuthButton>Sign Up</AuthButton>
        )}
      </div>
    </form>
  );
};

export default AuthRegister;
