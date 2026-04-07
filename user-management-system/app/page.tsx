"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { fetchUsers, deleteUser } from "@/lib/api";
import { User, Pagination as PaginationType } from "@/lib/types";
import UserTable from "@/components/UserTable";
import Pagination from "@/components/Pagination";
import SearchBar from "@/components/SearchBar";
import PageHeader from "@/components/PageHeader";
import { showToast } from "@/components/Toast";

export default function DashboardPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [pagination, setPagination] = useState<PaginationType>({
    page: 1,
    limit: 5,
    total: 0,
    totalPages: 0,
  });
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const loadUsers = useCallback(async (searchTerm: string, page: number) => {
    setLoading(true);
    try {
      const data = await fetchUsers(searchTerm, page, 5);
      setUsers(data.users);
      setPagination(data.pagination);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to load users", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers(search, pagination.page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadUsers(search, 1);
    }, 300);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  async function handleDelete(id: number) {
    try {
      await deleteUser(id);
      showToast("User deleted successfully", "success");
      await loadUsers(search, pagination.page);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to delete user", "error");
    }
  }

  function handlePageChange(page: number) {
    setPagination((prev) => ({ ...prev, page }));
    loadUsers(search, page);
  }

  return (
    <div>
      <PageHeader title="Users">
        <SearchBar value={search} onChange={setSearch} />
        <Link
          href="/users/add"
          className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors text-sm whitespace-nowrap"
        >
          + Add User
        </Link>
      </PageHeader>

      <UserTable users={users} loading={loading} onDelete={handleDelete} />
      <Pagination pagination={pagination} onPageChange={handlePageChange} />
    </div>
  );
}
