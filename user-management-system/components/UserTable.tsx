"use client";

import Link from "next/link";
import { User } from "@/lib/types";
import LoadingSpinner from "./LoadingSpinner";
import EmptyState from "./EmptyState";
import RoleBadge from "./RoleBadge";

interface Props {
  users: User[];
  loading: boolean;
  onDelete: (id: number) => void;
}

export default function UserTable({ users, loading, onDelete }: Props) {
  if (loading) {
    return <LoadingSpinner />;
  }

  if (users.length === 0) {
    return <EmptyState message="No users found" submessage="Add a user to get started" />;
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Name
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Email
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Role
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Created Date
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {user.name}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {user.email}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <RoleBadge role={user.role} />
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {new Date(user.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm flex gap-2">
                <Link
                  href={`/users/edit/${user.id}`}
                  className="text-indigo-600 hover:text-indigo-900 font-medium"
                >
                  Edit
                </Link>
                <button
                  onClick={() => {
                    if (confirm(`Delete user "${user.name}"?`)) {
                      onDelete(user.id);
                    }
                  }}
                  className="text-red-600 hover:text-red-900 font-medium"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
