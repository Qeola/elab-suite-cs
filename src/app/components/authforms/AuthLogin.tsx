"use client";

import { Label, TextInput } from "flowbite-react";
import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { HiEye, HiEyeOff } from "react-icons/hi";
import AuthLoadingButton from "@/app/components/resuable/button/AuthLoading";
import AuthButton from "@/app/components/resuable/button/AuthButton";
import { useRouter } from "next/navigation";
import { useLoginMutation } from "@/utils/hooks/useAuth";

const loginSchema = z.object({
  email: z.string().email("Invalid email format").min(1, "Email is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const AuthLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, touchedFields },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const loginMutation = useLoginMutation();

  const onSubmit = (values: LoginFormValues) => {
    loginMutation.mutate(values, {
      onSuccess: () => {
        reset();
        router.push("/dashboard/hr/onboarding/departments");
      },
    });
  };

  return (
    <form
      className="mt-6"
      onSubmit={handleSubmit((values) =>
        loginMutation.mutate(values, {
          onSuccess: () => {
            reset();
            router.push("/dashboard/hr/onboarding/departments");
          },
        })
      )}
    >
      <div className="mb-4">
        <Label
          htmlFor="email"
          value="Email Address *"
          className="mb-2 block"
        />
        <TextInput
          id="email"
          type="email"
          sizing="lg"
          className={`form-control w-full ${touchedFields.email && errors.email ? "error" : ""}`}
          {...register("email")}
        />
        {errors.email && (
          <div className="text-red-500 text-sm mt-1">{errors.email.message}</div>
        )}
      </div>

      <div className="mb-3">
        <Label
          htmlFor="password"
          value="Password *"
          className="mb-2 block"
        />
        <div className="relative w-full">
          <TextInput
            id="password"
            sizing="lg"
            type={showPassword ? "text" : "password"}
            className={`form-control w-full ${touchedFields.password && errors.password ? "error" : ""}`}
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            className="absolute inset-y-0 right-3 flex items-center text-gray-500"
          >
            {showPassword ? <HiEyeOff size={22} /> : <HiEye size={22} />}
          </button>
        </div>
        {errors.password && (
          <div className="text-red-500 text-sm mt-1">
            {errors.password.message}
          </div>
        )}
      </div>

      <div className="flex justify-end mb-5">
        <Link
          href="/auth/forgot-password"
          className="text-primary text-sm font-medium"
        >
          Forgot Password ?
        </Link>
      </div>

      <div className="mt-6">
        {loginMutation.isPending ? (
          <AuthLoadingButton />
        ) : (
          <AuthButton>Sign In</AuthButton>
        )}
      </div>
    </form>
  );
};

export default AuthLogin;
