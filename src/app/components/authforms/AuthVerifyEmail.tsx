"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "next/navigation";
import { z } from "zod";
import AuthLoadingButton from "@/app/components/resuable/button/AuthLoading";
import AuthButton from "@/app/components/resuable/button/AuthButton";
import { useVerifyEmailMutation } from "@/utils/hooks/useAuth";
import { Label, TextInput } from "flowbite-react";

const schema = z.object({ token: z.union([z.string(), z.array(z.string())]).refine(Boolean, "Email Token is required") });
type FormValues = z.infer<typeof schema>;

const AuthVerifyEmail = () => {
  const params = useParams();
  const token = Array.isArray(params.token) ? params.token[0] : params.token;
  const { register, handleSubmit, formState: { errors, touchedFields } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { token: token || "" },
  });
  const mutation = useVerifyEmailMutation();

  useEffect(() => {
    if (token) mutation.mutate({ token });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return (
    <form className="mt-6" onSubmit={handleSubmit((values) => mutation.mutate(values))}>
      <div className="mb-4">
        <Label htmlFor="token" value="Token *" className="mb-2 block" />
        <TextInput id="token" type="text" {...register("token")} className={`form-control w-full ${touchedFields.token && errors.token ? "error" : ""}`} sizing="lg" />
        {errors.token && <div className="text-red-500 text-sm mt-1">{errors.token.message}</div>}
      </div>
      <div className="mt-6">{mutation.isPending ? <AuthLoadingButton /> : <AuthButton>Verification Email</AuthButton>}</div>
    </form>
  );
};

export default AuthVerifyEmail;
