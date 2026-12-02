"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button, Tooltip, TextInput, Table, Select } from "flowbite-react";
import { Icon } from "@iconify/react";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import AuthButton from "@/app/components/resuable/button/AuthButton";
import { department, roles } from "@/app/context/invoices";

const employeeSchema = z.object({
  first_name: z.string().min(1, "Required"),
  last_name: z.string().min(1, "Required"),
  email: z.string().email("Invalid Email").min(1, "Required"),
  phone_number: z.string().min(1, "Required"),
  employee_id: z.string().min(1, "Required"),
  department: z.string().min(1, "Required"),
  role: z.string().min(1, "Required"),
  start_date: z.string().min(1, "Required"),
  job_title: z.string().min(1, "Required"),
});

const schema = z.object({ employee: z.array(employeeSchema).min(1) });
type FormValues = z.infer<typeof schema>;

const emptyEmployee: FormValues["employee"][number] = {
  first_name: "",
  last_name: "",
  email: "",
  phone_number: "",
  employee_id: "",
  department: "",
  role: "",
  start_date: "",
  job_title: "",
};

const page = () => {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { employee: [emptyEmployee] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "employee" });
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

  const errorFor = (index: number, field: keyof typeof emptyEmployee) =>
    errors.employee?.[index]?.[field]?.message;

  const fieldError = (message?: string) =>
    message ? <div className="text-red-500 text-sm">{message}</div> : null;

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="mt-6 overflow-x-auto">
        <Table>
          <Table.Head>
            <Table.HeadCell className="sticky left-0 bg-lightgray dark:bg-dark z-10"></Table.HeadCell>
            <Table.HeadCell>First Name *</Table.HeadCell>
            <Table.HeadCell>Last Name *</Table.HeadCell>
            <Table.HeadCell>Email *</Table.HeadCell>
            <Table.HeadCell>Phone Number *</Table.HeadCell>
            <Table.HeadCell>Employee ID *</Table.HeadCell>
            <Table.HeadCell>Department *</Table.HeadCell>
            <Table.HeadCell>Job Title *</Table.HeadCell>
            <Table.HeadCell>Role *</Table.HeadCell>
            <Table.HeadCell>Start Date *</Table.HeadCell>
            <Table.HeadCell>Actions</Table.HeadCell>
          </Table.Head>
          <Table.Body className="divide-y divide-border dark:divide-darkborder">
            {fields.map((field, index) => (
              <Table.Row key={field.id}>
                <Table.Cell className="whitespace-nowrap sticky left-0 bg-lightgray dark:bg-dark z-10">
                  <Tooltip content="Add Employee" placement="bottom">
                    <Button
                      type="button"
                      onClick={() => append({ ...emptyEmployee })}
                      className="p-0 mb-2 bg-lightprimary text-primary h-8 w-8 rounded-full flex justify-center items-center hover:bg-primary hover:text-white"
                    >
                      <Icon icon="mdi:plus-circle" height={18} />
                    </Button>
                  </Tooltip>
                </Table.Cell>
                {(["first_name", "last_name", "email", "phone_number", "employee_id"] as const).map((name) => (
                  <Table.Cell key={name} className="whitespace-nowrap min-w-44">
                    <TextInput
                      {...register(`employee.${index}.${name}`)}
                      sizing="lg"
                      placeholder={name === "employee_id" ? "ID" : name.replace("_", " ")}
                      type={name === "email" ? "email" : name === "phone_number" ? "tel" : "text"}
                      className={`form-control w-full ${errorFor(index, name) ? "error" : ""}`}
                    />
                    {fieldError(errorFor(index, name))}
                  </Table.Cell>
                ))}
                <Table.Cell className="whitespace-nowrap min-w-44">
                  <Select {...register(`employee.${index}.department`)} sizing="lg" className="form-control select-md w-full">
                    <option value="">Choose a department</option>
                    {department.map((item, i) => <option key={i} value={item.name}>{item.name}</option>)}
                  </Select>
                  {fieldError(errorFor(index, "department"))}
                </Table.Cell>
                <Table.Cell className="whitespace-nowrap min-w-44">
                  <TextInput {...register(`employee.${index}.job_title`)} sizing="lg" placeholder="Job Title" className="form-control w-full" />
                  {fieldError(errorFor(index, "job_title"))}
                </Table.Cell>
                <Table.Cell className="whitespace-nowrap min-w-44">
                  <Select {...register(`employee.${index}.role`)} sizing="lg" className="select-md form-control w-full">
                    <option value="">Choose a role</option>
                    {roles.map((role, i) => <option key={i} value={role}>{role}</option>)}
                  </Select>
                  {fieldError(errorFor(index, "role"))}
                </Table.Cell>
                <Table.Cell className="whitespace-nowrap min-w-44">
                  <TextInput {...register(`employee.${index}.start_date`)} sizing="lg" type="date" className="form-control w-full" />
                  {fieldError(errorFor(index, "start_date"))}
                </Table.Cell>
                <Table.Cell className="whitespace-nowrap">
                  <Tooltip content="Delete Employee" placement="bottom">
                    <Button
                      color="lighterror"
                      className="btn-circle py-2 mb-2"
                      disabled={fields.length === 1}
                      onClick={() => remove(index)}
                      type="button"
                    >
                      <Icon icon="solar:trash-bin-minimalistic-outline" height={18} />
                    </Button>
                  </Tooltip>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      </div>
      <div className="flex justify-end mt-3">
        <AuthButton>Invite Employee(s)</AuthButton>
      </div>
    </form>
  );
};

export default page;
