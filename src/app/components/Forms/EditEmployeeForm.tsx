"use client";
import React from "react";
import { Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { department } from "@/app/context/invoices";
import AuthButton from "../resuable/button/AuthButton";

const schema = z.object({
  firstName: z.string().min(1, "First Name is required"),
  lastName: z.string().min(1, "Last Name is required"),
  dob: z.string().min(1, "Date of Birth is required"),
  gender: z.string().min(1, "Gender is required"),
  department: z.string().min(1, "Department is required"),
  job_title: z.string().min(1, "Job Title is required"),
  employee_id: z.string().min(1, "Employee ID is required"),
  role: z.string().min(1, "Role is required"),
  start_date: z.string().min(1, "Start Date is required"),
  email: z.email("Invalid email").min(1, "Email is required"),
  phone: z
    .string()
    .regex(/^\d{10,15}$/, "Phone number must be 10-15 digits")
    .optional()
    .or(z.literal("")),
});
type FormValues = z.infer<typeof schema>;

function EditEmployeeForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      dob: "",
      gender: "",
      phone: "",
      start_date: "",
      department: "",
      job_title: "",
      employee_id: "",
      role: "",
    },
  });
  const mutation = useMutation({
    mutationFn: async (values: FormValues) => values,
  });
  const onSubmit = (values: FormValues) => {
    mutation.mutate(values, { onSuccess: () => reset() });
  };
  const err = (name: keyof FormValues) => (
    <>
      {errors[name] && (
        <div className="text-red-500 text-sm mt-1">{errors[name]?.message}</div>
      )}
    </>
  );

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="bg-lightgray dark:bg-gray-800/70 px-6 rounded-md">
          {/* Basic Info */}
          <div className="pb-3 mb-9 text-lg">Basic Information</div>
          <div className="grid grid-cols-12 gap-6">
            {/* First Name */}
            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              <div className="mb-2 block">
                <Label htmlFor="firstName" value="First Name *" />
              </div>
              <TextInput
                id="firstName"
                {...register("firstName")}
                sizing="lg"
                className="form-control w-full"
              />
              {err("firstName")}
            </div>

            {/* Last Name */}
            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              <div className="mb-2 block">
                <Label htmlFor="lastName" value="Last Name *" />
              </div>
              <TextInput
                id="lastName"
                {...register("lastName")}
                sizing="lg"
                className="form-control w-full"
              />
              {err("lastName")}
            </div>

            {/* Email */}
            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              <div className="mb-2 block">
                <Label htmlFor="email" value="Email *" />
              </div>
              <TextInput
                id="email"
                type="email"
                {...register("email")}
                sizing="lg"
                className="form-control w-full"
              />
              {err("email")}
            </div>

            {/* DOB */}
            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              <div className="mb-2 block">
                <Label htmlFor="dob" value="Date of Birth *" />
              </div>
              <TextInput
                id="dob"
                {...register("dob")}
                sizing="lg"
                className="form-control w-full"
              />
              {err("dob")}
            </div>

            {/* Gender */}
            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              <div className="mb-2 block">
                <Label htmlFor="gender" value="Gender *" />
              </div>
              <select
                id="gender"
                {...register("gender")}
                className="select-md form-control"
              >
                <option value=""></option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              {err("gender")}
            </div>

            {/* Start Date */}
            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              <div className="mb-2 block">
                <Label htmlFor="start_date" value="Start Date *" />
              </div>
              <TextInput
                id="start_date"
                type="date"
                {...register("start_date")}
                sizing="lg"
                className="form-control w-full"
              />
              {err("start_date")}
            </div>
          </div>

          {/* Work Info */}
          <div className="py-3 my-9 mb-3 text-lg">Work Information</div>

          <div className="grid grid-cols-12 gap-6">
            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              {/* Department */}
              <div className="mb-2 block">
                <Label htmlFor="department" value="Department *" />
              </div>
              <select
                {...register("department")}
                className="select-md form-control"
              >
                <option value="">Choose a department</option>
                {department.map((v, i) => (
                  <option key={i} value={v.name}>
                    {v.name}
                  </option>
                ))}
              </select>
              {err("department")}
            </div>
            {/* Job Title */}
            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              <div className="mb-2 block">
                <Label htmlFor="job_title" value="Job Title *" />
              </div>
              <TextInput
                id="job_title"
                {...register("job_title")}
                sizing="lg"
                className="form-control w-full"
              />
              {err("job_title")}
            </div>

            {/* Employee ID */}
            <div className="lg:col-span-6 md:col-span-6 col-span-12 mb-5">
              <div className="mb-2 block">
                <Label htmlFor="employee_id" value="Employee ID *" />
              </div>
              <TextInput
                id="employee_id"
                disabled
                {...register("employee_id")}
                sizing="lg"
                className="form-control w-full"
              />
              {err("employee_id")}
            </div>

            {/* Role */}
            <div className="lg:col-span-6 md:col-span-6 col-span-12 mb-5">
              <div className="mb-2 block">
                <Label htmlFor="role" value="Role" />
              </div>
              <TextInput
                id="role"
                {...register("role")}
                sizing="lg"
                className="form-control w-full"
              />
              {err("role")}
            </div>
          </div>
        </div>

        <div className="flex justify-end ">
          <div className="flex justify-end gap-3 mt-2">
            <AuthButton>Save Changes</AuthButton>
          </div>
        </div>
      </form>
    </div>
  );
}

export default EditEmployeeForm;
