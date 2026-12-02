"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Checkbox, Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import AuthLoadingButton from "../resuable/button/AuthLoading";
import AuthButton from "../resuable/button/AuthButton";

const schema = z.object({
  name: z.string().min(1, "Tax Name is required"),
  rate: z.string().min(1, "Tax Rate is required"),
  compound_tax: z.boolean(),
});
type FormValues = z.infer<typeof schema>;

const TaxRate = ({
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
    defaultValues: { name: "", rate: "", compound_tax: false },
  });
  const mutation = useMutation({
    mutationFn: async (values: FormValues) => values,
  });
  const onSubmit = (values: FormValues) => {
    setLoading(true);
    mutation.mutate(values, {
      onSuccess: () =>
        setTimeout(() => {
          setLoading(false);
          reset();
          console.log("Submitted Data:", values);
        }, 1500),
    });
  };

  return (
    <div>
      <form className="mt-6" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-12 gap-6 mb-4">
          {/* Tax Name */}
          <div className=" lg:col-span-6 md:col-span-6 col-span-12">
            <Label
              htmlFor="name"
              value="Account Code *"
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
          {/* Account Name */}
          <div className=" lg:col-span-6 md:col-span-6 col-span-12">
            <Label
              htmlFor="rate"
              value="Tax Rate *"
              className="mb-2 block"
            />
            <TextInput
              id="rate"
              {...register("rate")}
              type="text"
              className="form-control w-full"
              sizing="lg"
            />
            {errors.rate && (
              <div className="text-red-500 text-sm mt-1">
                {errors.rate.message}
              </div>
            )}
          </div>

          {/* Compound Tax */}
          <div className=" lg:col-span-6 md:col-span-6 col-span-12"></div>
          <div className=" lg:col-span-6 md:col-span-6 col-span-12">
            <Checkbox
              id="compound_tax"
              {...register("compound_tax")}
              className="checkbox me-2 form-control"
            />
            <Label
              htmlFor="compound_tax"
              className="opacity-90 font-normal cursor-pointer"
            >
              This tax is a compound tax
            </Label>
          </div>
        </div>
        {loading ? (
          <AuthLoadingButton />
        ) : (
          <AuthButton>Add Tax Rate</AuthButton>
        )}
      </form>
    </div>
  );
};

export default TaxRate;
