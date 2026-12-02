"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Label, Select, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import AuthLoadingButton from "../resuable/button/AuthLoading";
import AuthButton from "../resuable/button/AuthButton";
import { employees } from "@/app/context/invoices";

const schema = z.object({ name: z.string().min(1, "Name is required"), lead: z.string() });
type FormValues = z.infer<typeof schema>;

const DepartmentOnboarding = ({ loading, setLoading }: { loading: boolean; setLoading: (e: boolean) => void }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { name: "", lead: "" } });
  const mutation = useMutation({ mutationFn: async (values: FormValues) => values });
  const onSubmit = (values: FormValues) => { setLoading(true); mutation.mutate(values, { onSuccess: () => setTimeout(() => { setLoading(false); reset(); console.log("Submitted Data:", values); }, 1500) }); };
  return (
    <div>
      <form className="mt-6" onSubmit={handleSubmit(onSubmit)}>
        {/* Name */}
        <div className="mb-4">
          <Label htmlFor="name" value="Name *" className="mb-2 block" />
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
        {/* Lead */}
        <div className="mb-4">
          <Label htmlFor="lead" value="Lead *" className="mb-2 block" />
          <Select
            id="lead"
            {...register("lead")}
            sizing="lg"
            className="select-md"
          >
            <option value="">Nil</option>
            {employees.map((val, i) => (
              <option key={i} value={val.first_name}>
                {val.first_name}
              </option>
            ))}
          </Select>
        </div>
        {loading ? (
          <AuthLoadingButton />
        ) : (
          <AuthButton>Onboard Department</AuthButton>
        )}
      </form>
    </div>
  );
};

export default DepartmentOnboarding;
