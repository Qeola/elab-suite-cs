"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import AuthLoadingButton from "@/app/components/resuable/button/AuthLoading";
import AuthButton from "@/app/components/resuable/button/AuthButton";
import { useResendVerificationMutation } from "@/utils/hooks/useAuth";

const schema = z.object({
  email: z.string().email("Invalid email format").min(1, "Email is required"),
});
type FormValues = z.infer<typeof schema>;

const ResendVerificationEmail = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, touchedFields },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  });
  const mutation = useResendVerificationMutation();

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
          <div className="text-red-500 text-sm mt-1">
            {errors.email.message}
          </div>
        )}
      </div>
      <div className="mt-6">
        {mutation.isPending ? (
          <AuthLoadingButton />
        ) : (
          <AuthButton>Resend Verification Email</AuthButton>
        )}
      </div>
    </form>
  );
};

export default ResendVerificationEmail;
