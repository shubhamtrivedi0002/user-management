"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import UserForm from "@/components/UserForm";
import LoadingSpinner from "@/components/LoadingSpinner";
import PageHeader from "@/components/PageHeader";
import { fetchUser, updateUser } from "@/lib/api";
import { User } from "@/lib/types";
import { showToast } from "@/components/Toast";

export default function EditUserPage() {
  const params = useParams();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = Number(params.id);
    if (isNaN(id)) {
      showToast("Invalid user ID", "error");
      router.push("/");
      return;
    }
    fetchUser(id)
      .then(setUser)
      .catch((err) => {
        showToast(err instanceof Error ? err.message : "User not found", "error");
        router.push("/");
      })
      .finally(() => setLoading(false));
  }, [params.id, router]);

  async function handleSubmit(data: { name: string; email: string; role: string }) {
    try {
      await updateUser(Number(params.id), data);
      showToast("User updated successfully", "success");
      router.push("/");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to update user", "error");
      throw err;
    }
  }

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) return null;

  return (
    <div>
      <PageHeader title="Edit User" />
      <UserForm
        initialData={{ name: user.name, email: user.email, role: user.role }}
        onSubmit={handleSubmit}
        submitLabel="Update User"
      />
    </div>
  );
}
