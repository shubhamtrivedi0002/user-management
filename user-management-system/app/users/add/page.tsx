"use client";

import { useRouter } from "next/navigation";
import UserForm from "@/components/UserForm";
import PageHeader from "@/components/PageHeader";
import { createUser } from "@/lib/api";
import { showToast } from "@/components/Toast";

export default function AddUserPage() {
  const router = useRouter();

  async function handleSubmit(data: { name: string; email: string; role: string }) {
    try {
      await createUser(data);
      showToast("User created successfully", "success");
      router.push("/");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to create user", "error");
      throw err;
    }
  }

  return (
    <div>
      <PageHeader title="Add User" />
      <UserForm onSubmit={handleSubmit} submitLabel="Create User" />
    </div>
  );
}
