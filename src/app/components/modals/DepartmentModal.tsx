import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import AuthLoadingButton from "../resuable/button/AuthLoading";
import AuthButton from "../resuable/button/AuthButton";

const schema = z.object({ name: z.string().min(1, "Password is required") });
type FormValues = z.infer<typeof schema>;

const DepartmentModal = ({
  loading,
  setLoading,
}: {
  loading: boolean;
  setLoading: (e: boolean) => void;
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "" },
  });
  const mutation = useMutation({
    mutationFn: async (values: FormValues) => values,
  });

  const onSubmit = (values: FormValues) => {
    setLoading(true);
    mutation.mutate(values, {
      onSuccess: () => {
        setTimeout(() => {
          setLoading(false);
          reset();
          console.log("Submitted Data:", values);
        }, 1500);
      },
    });
  };

  return (
    <div className="space-y-6">
      <form className="mt-6" onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-4">
          <Label
            htmlFor="name"
            value="Department Name"
            className="mb-2 block"
          />
          <TextInput
            id="name"
            {...register("name")}
            type="text"
            className="form-control w-full"
            sizing="lg"
          />
          {errors.name && (
            <div className="text-red-500 text-sm mt-1">
              {errors.name.message}
            </div>
          )}
        </div>
        <div className="mt-6">
          {loading ? (
            <AuthLoadingButton>Onboarding</AuthLoadingButton>
          ) : (
            <AuthButton>Onboarding</AuthButton>
          )}
        </div>
      </form>
    </div>
  );
};

export default DepartmentModal;
