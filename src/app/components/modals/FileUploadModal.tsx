"use client";

import { useState } from "react";
import { Modal } from "flowbite-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { HiCloudUpload } from "react-icons/hi";
import SubmitButton from "../resuable/button/SubmitButton";
import FunctionButton from "../resuable/button/FunctionButton";

interface FileModalProps {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  onConfirm: () => void;
}

const allowedTypes = [
  "text/csv",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
];
const schema = z.object({
  file: z
    .custom<File>((value) => value instanceof File, "Please upload a file.")
    .refine(
      (file) => allowedTypes.includes(file.type),
      "Only CSV, XLS, or XLSX files are allowed.",
    ),
});
type FormValues = z.infer<typeof schema>;

const FileUploadModal: React.FC<FileModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
}) => {
  const [fileName, setFileName] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { file: undefined as unknown as File },
  });
  const onSubmit = (values: FormValues) => {
    console.log("Uploading:", values.file);
    onConfirm();
    onClose();
    reset();
    setFileName(null);
  };

  return (
    <Modal show={isOpen} onClose={onClose} size="lg">
      <Modal.Header className="pb-2">{title}</Modal.Header>
      <Modal.Body>
        <p className="text-gray-600 text-sm">
          Upload an Excel or .csv file to import your {title.toLowerCase()} data.
        </p>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="border-dashed border-2 border-gray-300 rounded-lg p-6 flex flex-col items-center mt-4">
            <HiCloudUpload className="text-primary text-4xl mb-2" />
            <p className="text-gray-500 text-sm">
              Drag and drop or{" "}
              <span className="text-blue-600 cursor-pointer">browse</span> file
            </p>
            <input
              type="file"
              accept=".csv,.xls,.xlsx"
              className="hidden"
              id="fileUpload"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) {
                  setValue("file", file, { shouldValidate: true });
                  setFileName(file.name);
                } else {
                  setFileName(null);
                }
              }}
            />
            <label
              htmlFor="fileUpload"
              className="cursor-pointer w-full text-center"
            >
              {fileName ? (
                <p className="mt-3 text-gray-700 font-medium text-sm">
                  {fileName}
                </p>
              ) : (
                <p className="mt-3 text-gray-400 text-sm">
                  No file selected
                </p>
              )}
            </label>
            {errors.file && (
              <div className="text-red-500 text-sm mt-2">
                {errors.file.message}
              </div>
            )}
          </div>
          <div className="flex justify-end mt-4 space-x-2">
            <FunctionButton click={onClose} variant="outlined">
              Cancel
            </FunctionButton>
            <SubmitButton>Upload</SubmitButton>
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default FileUploadModal;
