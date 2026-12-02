"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { Checkbox, Label, Select, TextInput } from "flowbite-react";
import AuthLoadingButton from "../resuable/button/AuthLoading";
import AuthButton from "../resuable/button/AuthButton";
import { accountType } from "@/utils/helpers/accountType";
import { currencies } from "@/utils/helpers/currency";

const schema = z
  .object({
    account_type: z.string().min(1, "Account Type is required"),
    account_name: z.string().min(1, "Account Name is required"),
    account_code: z.string().min(1, "Account Code is required"),
    description: z.string().min(1, "Description is required"),
    sub_account: z.boolean(),
    parent_account: z.string(),
    currency: z.string(),
    account_number: z.string(),
  })
  .superRefine((values, ctx) => {
    if (values.account_type === "bank" && !values.account_number)
      ctx.addIssue({
        code: "custom",
        path: ["account_number"],
        message: "Account Number is required",
      });
    if (values.account_type === "bank" && !values.currency)
      ctx.addIssue({
        code: "custom",
        path: ["currency"],
        message: "Currency is required",
      });
    if (values.account_type === "asset" && values.sub_account && !values.parent_account)
      ctx.addIssue({
        code: "custom",
        path: ["parent_account"],
        message: "Parent Account is required",
      });
  });
type FormValues = z.infer<typeof schema>;

const ChartOfAccount = ({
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
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      account_code: "",
      account_name: "",
      account_type: "",
      description: "",
      sub_account: false,
      parent_account: "",
      account_number: "",
      currency: "",
    },
  });
  const mutation = useMutation({
    mutationFn: async (values: FormValues) => values,
  });
  const values = watch();
  const onSubmit = (values: FormValues) => {
    setLoading(true);
    mutation.mutate(values, {
      onSettled: () => {
        setLoading(false);
        reset();
      },
    });
  };

  return (
    <div>
      <form className="mt-6" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-12 gap-6 mb-4">
          {/* Account Type */}
          <div className="lg:col-span-6 md:col-span-6 col-span-12 ">
            <div className="mb-2 block">
              <Label htmlFor="account_type" value="Account Type *" />
            </div>
            <Select
              id="account_type"
              {...register("account_type")}
              sizing="lg"
              className={`select-md form-control ${errors.account_type ? "error" : ""}`}
            >
              <option value=""></option>
              {accountType.map((type, index) => (
                <optgroup key={index} label={type.name}>
                  {type.name}
                  {type?.sub?.map((subType, subIndex) => (
                    <option key={subIndex} value={subType.toLowerCase()}>
                      {subType}
                    </option>
                  ))}
                </optgroup>
              ))}
            </Select>
            {errors.account_type && (
              <div className="text-red-500 text-sm mt-1">{errors.account_type.message}</div>
            )}
          </div>

          {/* Account Code */}
          <div className=" lg:col-span-6 md:col-span-6 col-span-12">
            <Label
              htmlFor="account_code"
              value="Account Code *"
              className="mb-2 block"
            />
            <TextInput
              id="account_code"
              {...register("account_code")}
              sizing="lg"
              className={`form-control w-full ${errors.account_code ? "error" : ""}`}
            />
            {errors.account_code && (
              <div className="text-red-500 text-sm mt-1">{errors.account_code.message}</div>
            )}
          </div>
          {/* Account Name */}
          <div className=" lg:col-span-6 md:col-span-6 col-span-12">
            <Label
              htmlFor="account_name"
              value="Account Name *"
              className="mb-2 block"
            />
            <TextInput
              id="account_name"
              {...register("account_name")}
              sizing="lg"
              className={`form-control w-full ${errors.account_name ? "error" : ""}`}
            />
            {errors.account_name && (
              <div className="text-red-500 text-sm mt-1">{errors.account_name.message}</div>
            )}
          </div>
          {/* Description */}
          <div className=" lg:col-span-6 md:col-span-6 col-span-12">
            <Label
              htmlFor="description"
              value="Description *"
              className="mb-2 block"
            />
            <TextInput
              id="description"
              {...register("description")}
              sizing="lg"
              className={`form-control w-full ${errors.description ? "error" : ""}`}
            />
            {errors.description && (
              <div className="text-red-500 text-sm mt-1">{errors.description.message}</div>
            )}
          </div>

          {/* Sub Account */}
          {values.account_type !== "bank" && (
            <div className=" lg:col-span-6 md:col-span-6 col-span-12">
              <Checkbox
                id="sub_account"
                {...register("sub_account")}
                className="checkbox me-2 form-control"
              />
              <Label
                htmlFor="sub_account"
                className="opacity-90 font-normal cursor-pointer"
              >
                Make a Sub Account
              </Label>
            </div>
          )}

          {/* Parent Account */}
          {values.account_type === "asset" && values.sub_account && (
            <div className=" lg:col-span-6 md:col-span-6 col-span-12">
              <Label
                htmlFor="parent_account"
                value="Parent Account *"
                className="mb-2 block"
              />
              <TextInput
                id="parent_account"
                {...register("parent_account")}
                sizing="lg"
                className="form-control w-full"
              />
              {errors.parent_account && (
                <div className="text-red-500 text-sm mt-1">{errors.parent_account.message}</div>
              )}
            </div>
          )}

          {/* Account Number */}
          {values.account_type === "bank" && (
            <div className=" lg:col-span-6 md:col-span-6 col-span-12">
              <Label
                htmlFor="account_number"
                value="Account Number *"
                className="mb-2 block"
              />
              <TextInput
                id="account_number"
                {...register("account_number")}
                sizing="lg"
                className="form-control"
              />
              {errors.account_number && (
                <div className="text-red-500 text-sm">{errors.account_number.message}</div>
              )}
            </div>
          )}

          {/* Currency */}
          {values.account_type === "bank" && (
            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              <Label
                htmlFor="currency"
                value="Currency *"
                className="mb-2 block"
              />
              <Select
                id="currency"
                {...register("currency")}
                sizing="lg"
                className="form-control select-md"
              >
                <option value="">Choose a currency</option>
                {currencies.map((val, i) => (
                  <option key={i} value={val}>
                    {val}
                  </option>
                ))}
              </Select>
              {errors.currency && (
                <div className="text-red-500 text-sm">{errors.currency.message}</div>
              )}
            </div>
          )}
        </div>
        {loading ? <AuthLoadingButton /> : <AuthButton>Add Account</AuthButton>}
      </form>
    </div>
  );
};

export default ChartOfAccount;
