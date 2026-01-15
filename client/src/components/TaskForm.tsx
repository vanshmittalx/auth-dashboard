"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import api from "@/lib/api";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { Label } from "./ui/Label";
import { useState, useEffect } from "react";
import { X } from "lucide-react";

const taskSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  status: z.enum(["pending", "in-progress", "completed"]).optional(),
});

type TaskFormData = z.infer<typeof taskSchema>;

interface TaskFormProps {
  onSuccess: () => void;
  onCancel: () => void;
  initialData?: any;
}

export function TaskForm({ onSuccess, onCancel, initialData }: TaskFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
        title: "",
        description: "",
        status: "pending"
    }
  });

  useEffect(() => {
      if (initialData) {
          setValue("title", initialData.title);
          setValue("description", initialData.description);
          setValue("status", initialData.status);
      }
  }, [initialData, setValue]);

  const onSubmit = async (data: TaskFormData) => {
    try {
      if (initialData) {
          await api.put(`/tasks/${initialData._id}`, data);
      } else {
          await api.post("/tasks", data);
      }
      onSuccess();
    } catch (error) {
      console.error("Failed to save task", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md relative">
        <button onClick={onCancel} className="absolute top-4 right-4 text-gray-500 hover:text-gray-700">
            <X className="h-5 w-5" />
        </button>
        <h2 className="text-xl font-bold mb-4">{initialData ? "Edit Task" : "Create Task"}</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" {...register("title")} className={errors.title ? "border-red-500" : ""} />
            {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input id="description" {...register("description")} />
          </div>
          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="ghost" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {initialData ? "Update" : "Create"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
