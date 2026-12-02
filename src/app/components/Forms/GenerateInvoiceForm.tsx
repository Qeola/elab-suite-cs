"use client";
import React from "react";
import { Label, Select, TextInput } from "flowbite-react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { menuItems } from "@/app/context/invoices";
import AuthButton from "../resuable/button/AuthButton";
import { currencies } from "@/utils/helpers/currency";

const schema = z.object({
  client_name: z.string().min(1, "Client's Name is required"),
  client_email: z
    .email("Invalid email format")
    .min(1, "Client's Email is required"),
  project_name: z.string().min(1, "Project Name is required"),
  focus: z.string().min(1, "Project Focus is required"),
  due_date: z.string().min(1, "Due Date is required"),
  project_timeline: z.string().min(1, "Project Timeline is required"),
  project_focus: z.string().min(1, "Project Focus is required"),
  tranches: z.string().min(1, "No. of Tranches is required"),
  trancheValues: z
    .array(z.object({ value: z.string().min(1, "Tranche Value is required") }))
    .min(1, "Tranche Value is required"),
  amount: z
    .number()
    .positive("Amount must be positive")
    .min(1, "Amount is required"),
  currency: z.string().min(1, "Currency is required"),
  payment_dueDate: z.string().min(1, "Payment Due Date is required"),
  discount: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

function GenerateInvoiceForm() {
  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      client_name: "",
      client_email: "",
      project_name: "",
      project_timeline: "",
      project_focus: "",
      tranches: "1",
      amount: 0,
      focus: "",
      due_date: "",
      currency: "USD",
      payment_dueDate: "",
      discount: "",
      trancheValues: [{ value: "" }],
    },
  });
  const { fields, append, remove } = useFieldArray({
    control,
    name: "trancheValues",
  });
  const mutation = useMutation({
    mutationFn: async (values: FormValues) => values,
  });
  const trancheCount = watch("tranches");

  const sync = (count: number) => {
    setValue("tranches", String(count));
    if (count > fields.length)
      for (let i = fields.length; i < count; i++) append({ value: "" });
    else if (count < fields.length)
      for (let i = fields.length; i > count; i--) remove(i - 1);
  };
  const onSubmit = (values: FormValues) =>
    mutation.mutate(values, { onSuccess: () => reset() });

  const fieldError = (name: keyof FormValues) =>
    errors[name] ? (
      <div className="text-red-500 text-sm mt-1">
        {String(errors[name]?.message || "")}
      </div>
    ) : null;

  return (
    <div>
      <h2 className="text-xl mb-6">Add New Invoice Details</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="bg-lightgray dark:bg-gray-800/70 p-6 my-6 rounded-md">
          <div className="grid grid-cols-12 gap-6">
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <div className="mb-2 block">
                <Label htmlFor="client_name" value="Client Name *" />
              </div>
              <Select
                id="client_name"
                {...register("client_name")}
                sizing="lg"
                className="select-md"
              >
                <option value="">Choose a client</option>
                {menuItems.map((v, i) => (
                  <option key={i} value={v}>
                    {v}
                  </option>
                ))}
              </Select>
              {fieldError("client_name")}
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <div className="mb-2 block">
                <Label htmlFor="client_email" value="Client Email *" />
              </div>
              <TextInput
                id="client_email"
                type="email"
                {...register("client_email")}
                sizing="lg"
                className="form-control w-full"
              />
              {fieldError("client_email")}
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12 mb-5">
              <div className="mb-2 block">
                <Label htmlFor="project_name" value="Product Name *" />
              </div>
              <TextInput
                id="project_name"
                {...register("project_name")}
                sizing="lg"
                className="form-control w-full"
              />
              {fieldError("project_name")}
            </div>
          </div>
          <div className="grid grid-cols-12 gap-6">
            <div className="lg:col-span-4 md:col-span-6 col-span-12 mb-5">
              <div className="mb-2 block">
                <Label htmlFor="project_timeline" value="Product Timeline *" />
              </div>
              <TextInput
                id="project_timeline"
                {...register("project_timeline")}
                sizing="lg"
                className="form-control w-full"
              />
              {fieldError("project_timeline")}
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12 mb-5">
              <div className="mb-2 block">
                <Label htmlFor="amount" value="Amount *" />
              </div>
              <TextInput
                id="amount"
                type="number"
                {...register("amount", { valueAsNumber: true })}
                sizing="lg"
                className="form-control w-full"
              />
              {fieldError("amount")}
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12 mb-5">
              <div className="mb-2 block">
                <Label htmlFor="currency" value="Currency *" />
              </div>
              <Select
                id="currency"
                {...register("currency")}
                sizing="lg"
                className="select-md"
              >
                <option value="">Choose a currency</option>
                {currencies.map((v, i) => (
                  <option key={i} value={v}>
                    {v}
                  </option>
                ))}
              </Select>
              {fieldError("currency")}
            </div>
          </div>
          <div className="grid grid-cols-12 gap-6">
            <div className="lg:col-span-4 md:col-span-6 col-span-12 mb-5">
              <div className="mb-2 block">
                <Label htmlFor="focus" value="Project Focus *" />
              </div>
              <Select
                id="focus"
                {...register("focus")}
                sizing="lg"
                className="select-md"
              >
                <option value="">Choose a focus</option>
                {menuItems.map((v, i) => (
                  <option key={i} value={v}>
                    {v}
                  </option>
                ))}
              </Select>
              {fieldError("focus")}
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <div className="mb-2 block">
                <Label htmlFor="due_date" value="Due Date *" />
              </div>
              <TextInput
                id="due_date"
                type="date"
                {...register("due_date")}
                sizing="lg"
                className="form-control w-full"
              />
              {fieldError("due_date")}
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12 mb-5">
              <div className="mb-2 block">
                <Label htmlFor="discount" value="Discount" />
              </div>
              <TextInput
                id="discount"
                type="number"
                {...register("discount")}
                sizing="lg"
                className="form-control w-full"
              />
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12 mb-5">
              <div className="mb-2 block">
                <Label htmlFor="tranches" value="No. of Tranches *" />
              </div>
              <Select
                id="tranches"
                value={trancheCount}
                onChange={(e) => sync(Number(e.target.value))}
                sizing="lg"
                className="select-md"
              >
                {[...Array(10)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </Select>
            </div>
            {fields.map((field, index) => (
              <div
                key={field.id}
                className="mb-3 lg:col-span-4 md:col-span-6 col-span-12"
              >
                <div className="mb-2 block">
                  <Label
                    htmlFor={`trancheValues.${index}.value`}
                    value={`Tranche ${index + 1} *`}
                  />
                </div>
                <TextInput
                  id={`trancheValues.${index}.value`}
                  {...register(`trancheValues.${index}.value`)}
                  sizing="lg"
                  className="form-control w-full"
                />
                {errors.trancheValues?.[index]?.value && (
                  <div className="text-red-500 text-sm mt-1">
                    {errors.trancheValues[index]?.value?.message}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Totals */}
        <div className="border-t border-ld  py-5 px-4 ">
          <div className="flex justify-end mb-3">
            <div className="flex gap-3 lg:w-1/5">
              <h2 className="max-w-52 w-full opacity-80">Sub Total:</h2>
              {/* <h3 className="ms-auto text-base">{formData.subtotal}</h3> */}
            </div>
          </div>
          <div className="flex justify-end mb-3">
            <div className="flex gap-3 lg:w-1/5">
              <h2 className="max-w-52 w-full opacity-80">Vat:</h2>
              {/* <h3 className="ms-auto text-base">{formData.vat}</h3> */}
            </div>
          </div>
          <div className="flex justify-end">
            <div className="flex gap-3 lg:w-1/5">
              <h2 className="max-w-52 w-full opacity-80">Grand Total:</h2>
              {/* <h3 className="ms-auto text-base">{formData.grandTotal}</h3> */}
            </div>
          </div>
        </div>
        <div className="flex justify-end ">
          <div className="flex justify-end gap-3 mt-2">
            <AuthButton>Create Invoice</AuthButton>
          </div>
        </div>
      </form>
    </div>
  );
}

export default GenerateInvoiceForm;
