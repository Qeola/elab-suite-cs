"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Label, TextInput } from "flowbite-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "next/navigation";
import { HiEye, HiEyeOff } from "react-icons/hi";
import { z } from "zod";
import AuthLoadingButton from "@/app/components/resuable/button/AuthLoading";
import AuthButton from "@/app/components/resuable/button/AuthButton";
import { useResetPasswordMutation } from "@/utils/hooks/useAuth";

const schema = z
  .object({
    token: z.union([z.string(), z.array(z.string())]).optional(),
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
    confirm_password: z.string(),
  })
  .refine((values) => values.password === values.confirm_password, {
    message: "Passwords must match",
    path: ["confirm_password"],
  });
type FormValues = z.infer<typeof schema>;

const AuthResetPassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const params = useParams();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, touchedFields },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { token: params.token, password: "", confirm_password: "" },
  });
  const mutation = useResetPasswordMutation();

  const onSubmit = (values: FormValues) =>
    mutation.mutate(values, {
      onSuccess: () => {
        reset();
        console.log("Submitted Data:", values);
      },
    });

  return (
    <form className="mt-6" onSubmit={handleSubmit(onSubmit)}>
      <div className="mb-4">
        <Label htmlFor="password" value="Password *" className="mb-2 block" />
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
        {errors.password && (
          <div className="text-red-500 text-sm mt-1">
            {errors.password.message}
          </div>
        )}
      </div>
      <div className="mb-4">
        <Label
          htmlFor="confirm_password"
          value="Confirm Password *"
          className="mb-2 block"
        />
        <div className="relative w-full">
          <TextInput
            id="confirm_password"
            {...register("confirm_password")}
            sizing="lg"
            type={showConfirmPassword ? "text" : "password"}
            className={`form-control w-full ${
              touchedFields.confirm_password && errors.confirm_password
                ? "error"
                : ""
            }`}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword((value) => !value)}
            className="absolute inset-y-0 right-3 flex items-center text-gray-500"
          >
            {showConfirmPassword ? <HiEyeOff size={22} /> : <HiEye size={22} />}
          </button>
        </div>
        {errors.confirm_password && (
          <div className="text-red-500 text-sm mt-1">
            {errors.confirm_password.message}
          </div>
        )}
      </div>
      <div className="mt-6">
        {mutation.isPending ? (
          <AuthLoadingButton />
        ) : (
          <AuthButton>Reset Password</AuthButton>
        )}
      </div>
    </form>
  );
};

export default AuthResetPassword;
