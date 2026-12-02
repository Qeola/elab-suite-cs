"use client";
import React from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import {
  Button,
  Checkbox,
  Label,
  Select,
  Table,
  TextInput,
  Tooltip,
} from "flowbite-react";
import { Icon } from "@iconify/react";
import AuthButton from "../resuable/button/AuthButton";
import { accountType } from "@/utils/helpers/accountType";
import { currencies } from "@/utils/helpers/currency";

const orderSchema = z.object({
  account_type: z.string().min(1, "Required"),
  description: z.string().min(1, "Required"),
  transaction_type: z.string().min(1, "Required"),
  contact: z.string().min(1, "Required"),
  tax: z.string().min(1, "Required"),
  debit: z.string(),
  credit: z.string(),
});
const schema = z.object({
  date: z.string().min(1, "Required"),
  journal_number: z.string().min(1, "Required"),
  reference_number: z.string().min(1, "Required"),
  currency: z.string().min(1, "Required"),
  journal_type: z.boolean(),
  status: z.string().min(1, "Required"),
  orders: z.array(orderSchema).min(1),
});
type FormValues = z.infer<typeof schema>;

const JournalEntriesForm: React.FC = () => {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
      journal_number: "",
      reference_number: "",
      currency: "",
      journal_type: false,
      status: "Pending",
      orders: [
        {
          account_type: "",
          contact: "",
          tax: "",
          debit: "",
          credit: "",
          description: "",
          transaction_type: "",
        },
      ],
    },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "orders" });
  const mutation = useMutation({
    mutationFn: async (values: FormValues) => values,
  });
  const onSubmit = (values: FormValues) =>
    mutation.mutate(values, { onSuccess: () => reset() });
  return (
    <div>
      <h2 className="text-xl mb-6">Add New Journal Entries</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-12 gap-6">
          <div className="lg:col-span-4 md:col-span-6 col-span-12">
            <div className="mb-2 block">
              <Label htmlFor="date" value="Date *" />
            </div>
            <TextInput
              id="date"
              type="date"
              {...register("date")}
              sizing="lg"
              className="form-control"
            />
            {errors.date && (
              <div className="text-red-500 text-sm">{errors.date.message}</div>
            )}
          </div>

          <div className="lg:col-span-4 md:col-span-6 col-span-12">
            <div className="mb-2 block">
              <Label htmlFor="journal_number" value="Journal Number *" />
            </div>
            <TextInput
              id="journal_number"
              {...register("journal_number")}
              sizing="lg"
              className="form-control"
            />
            {errors.journal_number && (
              <div className="text-red-500 text-sm">
                {errors.journal_number.message}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 md:col-span-6 col-span-12">
            <div className="mb-2 block">
              <Label
                htmlFor="reference_number"
                value="Reference Number *"
              />
            </div>
            <TextInput
              id="reference_number"
              {...register("reference_number")}
              sizing="lg"
              className="form-control"
            />
            {errors.reference_number && (
              <div className="text-red-500 text-sm">
                {errors.reference_number.message}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 md:col-span-6 col-span-12">
            <div className="mb-2 block">
              <Label htmlFor="currency" value="Currency *" />
            </div>
            <Select
              id="currency"
              {...register("currency")}
              sizing="lg"
              className="form-control"
            >
              <option value="">Choose a currency</option>
              {currencies.map((v, i) => (
                <option key={i} value={v}>
                  {v}
                </option>
              ))}
            </Select>
            {errors.currency && (
              <div className="text-red-500 text-sm">
                {errors.currency.message}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 md:col-span-6 col-span-12">
            <div className="mb-2 block">
              <Label htmlFor="journal_type" value="Journal Type" />
            </div>
            <Checkbox
              id="journal_type"
              {...register("journal_type")}
              className="checkbox me-2 form-control"
            />
            <Label
              htmlFor="journal_type"
              className="opacity-90 font-normal cursor-pointer"
            >
              Cash based journal
            </Label>
          </div>
        </div>
        <div className="mt-6 overflow-x-auto overflow-y-hidden">
          <Table className="mt-4">
            <Table.Head>
              <Table.HeadCell></Table.HeadCell>
              <Table.HeadCell>Account Type *</Table.HeadCell>
              <Table.HeadCell>Description *</Table.HeadCell>
              <Table.HeadCell>Contact *</Table.HeadCell>
              <Table.HeadCell>Transaction Type *</Table.HeadCell>
              <Table.HeadCell>Tax *</Table.HeadCell>
              <Table.HeadCell>Debit *</Table.HeadCell>
              <Table.HeadCell>Credit *</Table.HeadCell>
            </Table.Head>
            <Table.Body className="divide-y divide-border dark:divide-darkborder">
              {fields.map((field, index) => (
                <Table.Row key={field.id}>
                  <Table.Cell className="whitespace-nowrap">
                    <Tooltip content="Add Item" placement="bottom">
                      <Button
                        type="button"
                        className="p-0 mb-2 bg-lightprimary text-primary h-8 w-8 rounded-full flex justify-center items-center hover:bg-primary hover:text-white"
                        onClick={() =>
                          append({
                            account_type: "",
                            contact: "",
                            tax: "",
                            debit: "",
                            credit: "",
                            description: "",
                            transaction_type: "",
                          })
                        }
                      >
                        <Icon icon="mdi:plus-circle" height={18} />
                      </Button>
                    </Tooltip>
                  </Table.Cell>
                  <Table.Cell className="whitespace-nowrap min-w-44">
                    <Select
                      {...register(`orders.${index}.account_type`)}
                      sizing="lg"
                      className="select-md form-control"
                    >
                      <option value=""></option>
                      {accountType.map((type, i) => (
                        <optgroup key={i} label={type.name}>
                          {type.name}
                          {type?.sub?.map((sub, j) => (
                            <option key={j} value={sub.toLowerCase()}>
                              {sub}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </Select>
                  </Table.Cell>
                  <Table.Cell className="whitespace-nowrap min-w-44">
                    <TextInput
                      {...register(`orders.${index}.description`)}
                      sizing="lg"
                      className="form-control"
                    />
                  </Table.Cell>
                  <Table.Cell className="whitespace-nowrap min-w-44">
                    <TextInput
                      type="number"
                      {...register(`orders.${index}.contact`)}
                      sizing="lg"
                      className="form-control"
                    />
                  </Table.Cell>
                  <Table.Cell className="whitespace-nowrap min-w-44">
                    <TextInput
                      {...register(`orders.${index}.transaction_type`)}
                      sizing="lg"
                      className="form-control"
                    />
                  </Table.Cell>
                  <Table.Cell className="whitespace-nowrap min-w-44">
                    <Select
                      {...register(`orders.${index}.tax`)}
                      sizing="lg"
                      className="select-md form-control"
                    >
                      <option value=""></option>
                    </Select>
                  </Table.Cell>
                  <Table.Cell className="whitespace-nowrap min-w-44">
                    <TextInput
                      type="number"
                      {...register(`orders.${index}.credit`)}
                      sizing="lg"
                      className="form-control"
                    />
                  </Table.Cell>
                  <Table.Cell className="whitespace-nowrap min-w-44">
                    <TextInput
                      type="number"
                      {...register(`orders.${index}.debit`)}
                      sizing="lg"
                      className="form-control"
                    />
                  </Table.Cell>
                  <Table.Cell className="whitespace-nowrap">
                    <Tooltip content="Delete Item" placement="bottom">
                      <Button
                        type="button"
                        color="lighterror"
                        className="btn-circle p-0 mb-2"
                        onClick={() => remove(index)}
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

        <div className="flex justify-end ">
          <div className="flex justify-end gap-3 mt-2">
            <AuthButton>Submit</AuthButton>
          </div>
        </div>
      </form>
    </div>
  );
};

export default JournalEntriesForm;
