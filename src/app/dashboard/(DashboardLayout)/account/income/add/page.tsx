"use client";

import { Button, Tooltip, TextInput, Table, Select } from "flowbite-react";
import { Icon } from "@iconify/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import AuthButton from "@/app/components/resuable/button/AuthButton";
import { department } from "@/app/context/invoices";
import BreadcrumbComp from "../../../layout/shared/breadcrumb/BreadcrumbComp";
import { currencies } from "@/utils/helpers/currency";

const incomeSchema = z.object({
  name: z.string().min(1, "Required"),
  description: z.string().min(1, "Required"),
  category: z.string().min(1, "Required"),
  currency: z.string().min(1, "Required"),
  amount: z
    .string()
    .refine((value) => Number(value) > 0, "Amount must be greater than 0"),
  date: z.string().min(1, "Required"),
  status: z.string().min(1, "Required"),
  bank: z.string().min(1, "Required"),
  type: z.string().min(1, "Required"),
});

const schema = z.object({ income: z.array(incomeSchema).min(1) });
type FormValues = z.infer<typeof schema>;

const page = () => {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      income: [
        {
          name: "",
          description: "",
          category: "",
          currency: "",
          amount: "",
          date: "",
          status: "",
          bank: "",
          type: "",
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "income" });
  const mutation = useMutation({
    mutationFn: async (values: FormValues) => values,
  });

  const onSubmit = (values: FormValues) => {
    mutation.mutate(values, {
      onSuccess: () => {
        setTimeout(() => {
          reset();
          console.log("Submitted Data:", values);
        }, 1500);
      },
    });
  };

  const BCrumb = [
    {
      to: "\/dashboard\/account\/income",
      title: "Income",
    },
    {
      title: "Income Details",
    },
  ];

  const fieldError = (message?: string) =>
    message ? (
      <div className="text-red-500 text-sm mt-1">{message}</div>
    ) : null;

  return (
    <>
      <BreadcrumbComp
        title="Income"
        items={BCrumb}
        image="/images/crumbs/income.svg"
      />
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mt-6 overflow-x-auto">
          <Table>
            <Table.Head>
              <Table.HeadCell className="sticky left-0 bg-lightgray dark:bg-dark z-10"></Table.HeadCell>
              <Table.HeadCell>Income Type *</Table.HeadCell>
              <Table.HeadCell>Name *</Table.HeadCell>
              <Table.HeadCell>Category *</Table.HeadCell>
              <Table.HeadCell>Description *</Table.HeadCell>
              <Table.HeadCell>Bank *</Table.HeadCell>
              <Table.HeadCell>Amount *</Table.HeadCell>
              <Table.HeadCell>Currency *</Table.HeadCell>
              <Table.HeadCell>Date *</Table.HeadCell>
              <Table.HeadCell>Status</Table.HeadCell>
              <Table.HeadCell>Action</Table.HeadCell>
            </Table.Head>
            <Table.Body className="divide-y divide-border dark:divide-darkborder">
              {fields.map((field, index) => (
                <Table.Row key={field.id}>
                  <Table.Cell className="whitespace-nowrap sticky left-0 bg-lightgray dark:bg-dark z-10">
                    <Tooltip content="Add income" placement="bottom">
                      <Button
                        className="p-0 mb-2 bg-lightprimary text-primary h-8 w-8 rounded-full flex justify-center items-center hover:bg-primary hover:text-white"
                        onClick={() =>
                          append({
                            name: "",
                            description: "",
                            category: "",
                            amount: "",
                            currency: "",
                            date: "",
                            status: "",
                            bank: "",
                            type: "",
                          })
                        }
                        type="button"
                      >
                        <Icon icon="mdi:plus-circle" height={18} />
                      </Button>
                    </Tooltip>
                  </Table.Cell>

                  <Table.Cell className="whitespace-nowrap min-w-44">
                    <Select
                      {...register(`income.${index}.type`)}
                      sizing="lg"
                      className={`form-control select-md ${
                        errors.income?.[index]?.type ? "error" : ""
                      }`}
                    >
                      <option value=""></option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </Select>
                    {fieldError(errors.income?.[index]?.type?.message)}
                  </Table.Cell>

                  <Table.Cell className="whitespace-nowrap min-w-44">
                    <TextInput
                      {...register(`income.${index}.name`)}
                      sizing="lg"
                      placeholder="Name"
                      className={`form-control w-full ${
                        errors.income?.[index]?.name ? "error" : ""
                      }`}
                    />
                    {fieldError(errors.income?.[index]?.name?.message)}
                  </Table.Cell>

                  <Table.Cell className="whitespace-nowrap min-w-44">
                    <Select
                      {...register(`income.${index}.category`)}
                      sizing="lg"
                      className={`form-control select-md w-full ${
                        errors.income?.[index]?.category ? "error" : ""
                      }`}
                    >
                      <option value="">Choose a category</option>
                      {department.map((val, i) => (
                        <option key={i} value={val.name}>
                          {val.name}
                        </option>
                      ))}
                    </Select>
                    {fieldError(errors.income?.[index]?.category?.message)}
                  </Table.Cell>

                  <Table.Cell className="whitespace-nowrap min-w-44">
                    <TextInput
                      {...register(`income.${index}.description`)}
                      sizing="lg"
                      placeholder="Description"
                      className={`form-control w-full ${
                        errors.income?.[index]?.description ? "error" : ""
                      }`}
                    />
                    {fieldError(errors.income?.[index]?.description?.message)}
                  </Table.Cell>

                  <Table.Cell className="whitespace-nowrap min-w-44">
                    <Select
                      {...register(`income.${index}.bank`)}
                      sizing="lg"
                      className={`form-control select-md ${
                        errors.income?.[index]?.bank ? "error" : ""
                      }`}
                    >
                      <option value=""></option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </Select>
                    {fieldError(errors.income?.[index]?.bank?.message)}
                  </Table.Cell>

                  <Table.Cell className="whitespace-nowrap min-w-44">
                    <TextInput
                      {...register(`income.${index}.amount`)}
                      sizing="lg"
                      placeholder="0"
                      className={`form-control w-full ${
                        errors.income?.[index]?.amount ? "error" : ""
                      }`}
                    />
                    {fieldError(errors.income?.[index]?.amount?.message)}
                  </Table.Cell>

                  <Table.Cell className="whitespace-nowrap min-w-44">
                    <Select
                      {...register(`income.${index}.currency`)}
                      sizing="lg"
                      className={`select-md form-control w-full ${
                        errors.income?.[index]?.currency ? "error" : ""
                      }`}
                    >
                      <option value="">Choose a currency</option>
                      {currencies.map((val, i) => (
                        <option key={i} value={val}>
                          {val}
                        </option>
                      ))}
                    </Select>
                    {fieldError(errors.income?.[index]?.currency?.message)}
                  </Table.Cell>

                  <Table.Cell className="whitespace-nowrap min-w-44">
                    <TextInput
                      {...register(`income.${index}.date`)}
                      sizing="lg"
                      placeholder="date"
                      type="date"
                      className={`form-control w-full ${
                        errors.income?.[index]?.date ? "error" : ""
                      }`}
                    />
                    {fieldError(errors.income?.[index]?.date?.message)}
                  </Table.Cell>

                  <Table.Cell className="whitespace-nowrap min-w-44">
                    <TextInput
                      {...register(`income.${index}.status`)}
                      sizing="lg"
                      placeholder="Status"
                      className={`form-control w-full ${
                        errors.income?.[index]?.status ? "error" : ""
                      }`}
                    />
                    {fieldError(errors.income?.[index]?.status?.message)}
                  </Table.Cell>

                  <Table.Cell className="whitespace-nowrap">
                    <Tooltip content="Delete income" placement="bottom">
                      <Button
                        color="lighterror"
                        className="btn-circle py-2 mb-2"
                        disabled={fields.length === 1}
                        onClick={() => remove(index)}
                        type="button"
                      >
                        <Icon
                          icon="solar:trash-bin-minimalistic-outline"
                          height={18}
                        />
                      </Button>
                    </Tooltip>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
        </div>
        <div className="flex justify-end mt-3">
          <div className="flex justify-end gap-3 mt-2">
            <AuthButton>
              {mutation.isPending ? "Adding..." : "Add Income"}
            </AuthButton>
          </div>
        </div>
      </form>
    </>
  );
};

export default page;
