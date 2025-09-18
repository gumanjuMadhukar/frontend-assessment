"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserData, userSchema } from "./userSchema";
import api from "../api/axios";
;

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<UserData>({
    resolver: zodResolver(userSchema),
  });

  const onSubmit = async (data: UserData) => {
    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("password", data.password);
      if (data.image instanceof File) {
        formData.append("image", data.image);
      }

      const response = await api.post("/users", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("✅ User created:", response.data);
    } catch (error) {
      console.error("❌ Error creating user:", error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 max-w-md mx-auto"
      encType="multipart/form-data"
    >
      {/* Name */}
      <div>
        <label className="block">Name</label>
        <input {...register("name")} className="border p-2 rounded w-full" />
        {errors.name && <p className="text-red-500">{errors.name.message}</p>}
      </div>

      {/* Email */}
      <div>
        <label className="block">Email</label>
        <input {...register("email")} className="border p-2 rounded w-full" />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}
      </div>

      {/* Password */}
      <div>
        <label className="block">Password</label>
        <input
          type="password"
          {...register("password")}
          className="border p-2 rounded w-full"
        />
        {errors.password && (
          <p className="text-red-500">{errors.password.message}</p>
        )}
      </div>

      {/* Image */}
      <div>
        <label className="block">Profile Image</label>
        <input
          type="file"
          accept="image/*"
          {...register("image")}
          className="border p-2 rounded w-full"
        />
        {errors.image && (
          <p className="text-red-500">{errors.image.message as string}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-500 text-white p-2 rounded w-full"
      >
        {isSubmitting ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}
